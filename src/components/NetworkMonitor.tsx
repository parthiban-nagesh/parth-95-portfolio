import { useEffect, useState } from 'react'
import { MONITOR_TARGET, SECURITY_HEADERS } from '../lib/network'
import type { NetworkSnapshot } from '../lib/network'
import '../styles/network.css'

const ms = (value: number | null | undefined) => value == null ? '—' : `${value} ms`
const available = (sample: NetworkSnapshot) => sample.http.status !== null && sample.http.status >= 200 && sample.http.status < 400
const headerLabels: Record<string, string> = { 'strict-transport-security': 'HSTS', 'content-security-policy': 'Content Security Policy', 'x-content-type-options': 'X-Content-Type-Options', 'x-frame-options': 'X-Frame-Options', 'referrer-policy': 'Referrer Policy', 'permissions-policy': 'Permissions Policy' }

export function NetworkMonitor() {
  const [samples, setSamples] = useState<NetworkSnapshot[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState<'Overview' | 'DNS' | 'TLS & HTTP'>('Overview')
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let inFlight = false
    async function poll() {
      if (inFlight) return
      inFlight = true
      setLoading(true)
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}api/network-diagnostics`, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]) })
        if (!res.ok) throw new Error(`Monitoring API returned HTTP ${res.status}`)
        const data: NetworkSnapshot = await res.json()
        if (!data.http || !data.checkedAt || !Array.isArray(data.dns)) throw new Error('Invalid monitoring response')
        if (controller.signal.aborted) return
        setSamples(previous => previous.at(-1)?.checkedAt === data.checkedAt ? previous : [...previous.slice(-29), data])
        setError('')
      } catch (err) {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'Unable to reach monitoring API')
      } finally {
        inFlight = false
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    void poll()
    const interval = window.setInterval(poll, 60000)
    return () => { controller.abort(); window.clearInterval(interval) }
  }, [refresh])

  const latest = samples.at(-1)
  const successful = samples.filter(available).length
  const latencies = samples.flatMap(s => s.http.headersMs === null ? [] : [s.http.headersMs])
  const average = latencies.length ? Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length) : null
  const max = Math.max(100, ...latencies)
  const certificateDays = latest?.tls?.validUntil ? Math.floor((Date.parse(latest.tls.validUntil) - Date.parse(latest.checkedAt)) / 86400000) : null

  return <div className="network-monitor">
    <div className="network-toolbar"><span className="network-target"><strong>Target:</strong> {MONITOR_TARGET}</span><button type="button" disabled={loading} onClick={() => setRefresh(n => n + 1)}>{loading ? 'Checking…' : 'Refresh'}</button></div>
    <div className="network-meta" role="status"><span className={`network-indicator ${error || !latest ? 'unknown' : available(latest) ? 'up' : 'down'}`} /> <strong>{error ? 'API unavailable' : latest ? available(latest) ? 'Available' : 'Check failed' : 'Waiting for probe'}</strong><span>{latest ? `Probe: ${latest.probe} · ${new Date(latest.checkedAt).toLocaleTimeString()}` : 'Server-side HTTPS check'}</span></div>
    {error && <div className="network-warning">{error}. {latest ? 'Showing the last received sample.' : 'No live data yet.'}</div>}
    <nav className="network-tabs" aria-label="Network diagnostics views">{(['Overview', 'DNS', 'TLS & HTTP'] as const).map(name => <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}>{name}</button>)}</nav>
    <div className="network-panel">
      {tab === 'Overview' && <>
        <p className="network-intro"><strong>About this monitor:</strong> Inspired by my work with Zabbix, this application uses a Node.js monitoring probe to check my portfolio's network availability, performance, and HTTPS security. It resolves DNS records, measures TCP and TLS connection setup, and sends an HTTPS HEAD request to measure response time without downloading the page. These are real server-side measurements, not simulated data.</p>
        <div className="network-metrics">
          <div><span>HTTP status</span><strong>{latest?.http.status ?? '—'}</strong><small>{latest?.http.protocol ?? latest?.http.error ?? 'Awaiting check'}</small></div>
          <div><span>Time to headers</span><strong>{ms(latest?.http.headersMs)}</strong><small>HTTPS HEAD</small></div>
          <div><span>Sample availability</span><strong>{samples.length ? `${Math.round(successful / samples.length * 100)}%` : '—'}</strong><small>{successful}/{samples.length} checks passed</small></div>
          <div><span>Certificate expires</span><strong>{certificateDays != null && Number.isFinite(certificateDays) ? `${certificateDays} days` : '—'}</strong><small>{latest?.tls?.version ?? 'TLS not measured'}</small></div>
        </div>
        <fieldset className="network-graph"><legend>HTTPS response history</legend><div className="network-graph-meta"><span>Mean: {ms(average)}</span><span>{samples.length} / 30 samples</span></div><div className="network-chart" aria-label="Recent HTTPS response times">
          <div className="network-axis"><span>{max} ms</span><span>{Math.round(max / 2)}</span><span>0</span></div>
          <div className="network-bars">{samples.map(s => <div className="network-bar-slot" key={s.checkedAt}><div title={`${new Date(s.checkedAt).toLocaleTimeString()}: ${s.http.headersMs === null ? s.http.error ?? 'No response' : ms(s.http.headersMs)}`} className={`network-bar ${available(s) ? '' : 'failed'}`} style={{ height: `${s.http.headersMs === null ? 7 : Math.max(3, s.http.headersMs / max * 100)}%` }} /></div>)}{!samples.length && <span className="network-empty">Waiting for the first measurement</span>}</div></div><div className="network-graph-meta"><span>Older</span><span>Newest</span></div></fieldset>
        <fieldset><legend>Connection timing</legend><dl className="network-details"><dt>DNS lookup</dt><dd>{ms(latest?.http.dnsMs)}</dd><dt>TCP connection</dt><dd>{ms(latest?.http.tcpMs)}</dd><dt>TLS handshake</dt><dd>{ms(latest?.http.tlsMs)}</dd><dt>Remote address</dt><dd>{latest?.http.address ?? '—'}</dd></dl></fieldset>
        <p className="network-note">Checks run on demand while this app is open, every 60 seconds (30-second server cache). History is local to this session, not continuous uptime or ICMP ping.</p>
      </>}
      {tab === 'DNS' && <><fieldset><legend>DNS resolver results</legend><div className="network-table-scroll"><table className="network-table"><thead><tr><th>Type / Host</th><th>Answer</th><th>TTL</th><th>Query</th></tr></thead><tbody>{latest?.dns.flatMap(record => record.values.length ? record.values.map((item, i) => <tr key={`${record.type}-${i}`}><td><strong>{record.type}</strong><br />{record.host}</td><td>{item.value}</td><td>{item.ttl == null ? '—' : `${item.ttl}s`}</td><td>{ms(record.ms)}</td></tr>) : [<tr key={record.type}><td><strong>{record.type}</strong><br />{record.host}</td><td>{record.error === 'ENODATA' || record.error === 'ENOTFOUND' ? `No answer (${record.error})` : `Unavailable (${record.error ?? 'no answer'})`}</td><td>—</td><td>{ms(record.ms)}</td></tr>]) ?? <tr><td colSpan={4}>Awaiting DNS results</td></tr>}</tbody></table></div></fieldset><p className="network-note">A, AAAA and CNAME records are queried for the monitored hostname; NS records are queried for its apex domain. TTL is reported where the resolver provides it.</p></>}
      {tab === 'TLS & HTTP' && <><fieldset><legend>TLS connection</legend><dl className="network-details"><dt>Certificate validation</dt><dd>{latest?.tls ? latest.tls.authorized ? 'Trusted' : 'Not trusted' : 'Not measured'}</dd><dt>Protocol</dt><dd>{latest?.tls?.version ?? '—'}</dd><dt>Cipher suite</dt><dd>{latest?.tls?.cipher ?? '—'}</dd><dt>Issuer</dt><dd>{latest?.tls?.issuer ?? '—'}</dd><dt>Valid until</dt><dd>{latest?.tls?.validUntil ?? '—'}</dd></dl></fieldset><fieldset><legend>HTTP security headers</legend><table className="network-table"><thead><tr><th>Header</th><th>Observed value</th></tr></thead><tbody>{SECURITY_HEADERS.map(key => <tr key={key}><td>{headerLabels[key]}</td><td>{latest?.http.status == null ? 'Not measured' : latest.http.headers[key] || 'Not observed'}</td></tr>)}</tbody></table></fieldset><p className="network-note">Observations from the HTTPS HEAD response, not a complete security audit. Missing headers alone do not establish a vulnerability.</p></>}
    </div>
  </div>
}
