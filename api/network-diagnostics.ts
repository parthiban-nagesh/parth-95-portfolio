import { Resolver } from 'node:dns/promises'
import { request } from 'node:https'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { TLSSocket } from 'node:tls'
import type { DnsRecord, NetworkSnapshot } from '../src/lib/network.ts'

// Keep the function's runtime dependencies self-contained. Vercel emits this
// file as JavaScript and does not retain the frontend's TypeScript modules.
const MONITOR_TARGET = 'www.parthibannagesh.com'
const SECURITY_HEADERS = ['strict-transport-security', 'content-security-policy', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy']

const CACHE_MS = 30_000
let latest: NetworkSnapshot | undefined
let pending: Promise<NetworkSnapshot> | undefined
const elapsed = (start: number) => Math.round(performance.now() - start)

function errorCode(error: unknown) {
  const code = (error as NodeJS.ErrnoException)?.code
  return typeof code === 'string' ? code : 'PROBE_FAILED'
}

async function queryDns(host: string, type: 'A' | 'AAAA' | 'CNAME' | 'NS'): Promise<DnsRecord> {
  const resolver = new Resolver({ timeout: 2500, tries: 1 })
  const start = performance.now()
  try {
    const values = type === 'A' ? (await resolver.resolve4(host, { ttl: true })).map(r => ({ value: r.address, ttl: r.ttl }))
      : type === 'AAAA' ? (await resolver.resolve6(host, { ttl: true })).map(r => ({ value: r.address, ttl: r.ttl }))
      : (await (type === 'CNAME' ? resolver.resolveCname(host) : resolver.resolveNs(host))).map(value => ({ value }))
    return { host, type, values, ms: elapsed(start) }
  } catch (error) {
    return { host, type, values: [], ms: elapsed(start), error: errorCode(error) }
  }
}

function probeHttps(): Promise<Pick<NetworkSnapshot, 'http' | 'tls'>> {
  return new Promise(resolve => {
    const start = performance.now()
    const http: NetworkSnapshot['http'] = { status: null, headersMs: null, dnsMs: null, tcpMs: null, tlsMs: null, protocol: null, address: null, headers: {} }
    let tls: NetworkSnapshot['tls'] = null
    let dnsAt: number | undefined
    let tcpAt: number | undefined
    const req = request(`https://${MONITOR_TARGET}/`, { method: 'HEAD', agent: false, headers: { 'User-Agent': 'Parth95-Network-Monitor/1.0' } }, res => {
      http.status = res.statusCode ?? null
      http.headersMs = elapsed(start)
      http.protocol = `HTTP/${res.httpVersion}`
      for (const key of [...SECURITY_HEADERS, 'cache-control', 'server', 'x-vercel-cache']) {
        const value = res.headers[key]
        if (value) http.headers[key] = Array.isArray(value) ? value.join(', ') : value
      }
      res.resume()
      clearTimeout(timer)
      resolve({ http, tls })
    })
    req.on('socket', socket => {
      const secure = socket as TLSSocket
      secure.once('lookup', error => { if (!error) { dnsAt = performance.now(); http.dnsMs = Math.round(dnsAt - start) } })
      secure.once('connect', () => { tcpAt = performance.now(); if (dnsAt !== undefined) http.tcpMs = Math.round(tcpAt - dnsAt); http.address = secure.remoteAddress ?? null })
      secure.once('secureConnect', () => {
        if (tcpAt !== undefined) http.tlsMs = elapsed(tcpAt)
        const cert = secure.getPeerCertificate()
        const issuer = cert.issuer?.O ?? cert.issuer?.CN ?? 'Unknown'
        tls = { version: secure.getProtocol() ?? 'Unknown', cipher: secure.getCipher().name, issuer: Array.isArray(issuer) ? issuer.join(', ') : issuer, validUntil: cert.valid_to ?? '', authorized: secure.authorized }
      })
    })
    const timer = setTimeout(() => req.destroy(Object.assign(new Error('Probe timed out'), { code: 'ETIMEDOUT' })), 7000)
    req.on('error', error => { clearTimeout(timer); http.error = errorCode(error); resolve({ http, tls }) })
    req.end()
  })
}

async function collect(): Promise<NetworkSnapshot> {
  const [result, ...dns] = await Promise.all([probeHttps(), queryDns(MONITOR_TARGET, 'A'), queryDns(MONITOR_TARGET, 'AAAA'), queryDns(MONITOR_TARGET, 'CNAME'), queryDns('parthibannagesh.com', 'NS')])
  return { target: MONITOR_TARGET, probe: process.env.VERCEL_REGION ? `Vercel / ${process.env.VERCEL_REGION}` : 'Local Node.js', checkedAt: new Date().toISOString(), ...result, dns }
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'GET') { res.statusCode = 405; res.setHeader('Allow', 'GET'); res.end(JSON.stringify({ error: 'Method not allowed' })); return }
  try {
    if (!latest || Date.now() - Date.parse(latest.checkedAt) >= CACHE_MS) {
      pending ??= collect().then(snapshot => { latest = snapshot; return snapshot }).finally(() => { pending = undefined })
      await pending
    }
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30')
    res.end(JSON.stringify(latest))
  } catch {
    res.statusCode = 503
    res.end(JSON.stringify({ error: 'Monitoring service unavailable' }))
  }
}
