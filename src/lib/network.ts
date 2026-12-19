export type DnsRecord = { host: string; type: string; values: { value: string; ttl?: number }[]; ms: number; error?: string }

export type NetworkSnapshot = {
  target: string
  probe: string
  checkedAt: string
  http: {
    status: number | null; headersMs: number | null; dnsMs: number | null; tcpMs: number | null; tlsMs: number | null
    protocol: string | null; address: string | null; headers: Record<string, string>; error?: string
  }
  tls: { version: string; cipher: string; issuer: string; validUntil: string; authorized: boolean } | null
  dns: DnsRecord[]
}

export const MONITOR_TARGET = 'www.parthibannagesh.com'
export const SECURITY_HEADERS = ['strict-transport-security', 'content-security-policy', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy']
