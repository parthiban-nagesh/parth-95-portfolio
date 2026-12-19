/** A deliberately small IPv4 Ethernet/ARP/routing model. No live network traffic. */
export type DeviceKind = 'pc' | 'switch' | 'router'
export type LabPort = { id: string; address: string }
export type StaticRoute = { network: string; nextHop: string }
export type LabDevice = { id: string; name: string; kind: DeviceKind; x: number; y: number; ports: LabPort[]; gateway: string; routes: StaticRoute[] }
export type Endpoint = { device: string; port: string }
export type LabLink = { id: string; a: Endpoint; b: Endpoint; up: boolean }
export type Topology = { devices: LabDevice[]; links: LabLink[] }
export type Step = { layer: 'IP' | 'ARP' | 'L2' | 'ICMP' | 'DROP'; device: string; message: string; links: string[]; origin: string }
export type PingResult = { ok: boolean; steps: Step[] }
export type Preset = 'working' | 'gateway' | 'route' | 'cable' | 'empty'

export function ipv4(value: string): number | null {
  const parts = value.trim().split('.')
  if (parts.length !== 4 || parts.some(p => !/^(0|[1-9]\d{0,2})$/.test(p) || +p > 255)) return null
  return parts.reduce((n, p) => n * 256 + +p, 0) >>> 0
}

export function formatIp(ip: number) { return [24, 16, 8, 0].map(shift => (ip >>> shift) & 255).join('.') }
export function parseCidr(value: string) {
  const [address, bits, extra] = value.trim().split('/')
  const ip = ipv4(address)
  if (ip === null || extra !== undefined || !/^(0|[1-9]|[12]\d|3[0-2])$/.test(bits ?? '')) return null
  const prefix = +bits
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0
  return { ip, prefix, network: (ip & mask) >>> 0, mask }
}
function contains(cidr: ReturnType<typeof parseCidr>, ip: number) { return !!cidr && ((ip & cidr.mask) >>> 0) === cidr.network }
const sameEndpoint = (a: Endpoint, b: Endpoint) => a.device === b.device && a.port === b.port
export const endpointKey = (p: Endpoint) => `${p.device}:${p.port}`
export function portConnected(topology: Topology, endpoint: Endpoint) { return topology.links.some(l => sameEndpoint(l.a, endpoint) || sameEndpoint(l.b, endpoint)) }

export function makeDevice(id: string, kind: DeviceKind, name: string, x: number, y: number): LabDevice {
  const ports = Array.from({ length: kind === 'pc' ? 1 : kind === 'router' ? 4 : 6 }, (_, index) => ({ id: kind === 'switch' ? `p${index + 1}` : `eth${index}`, address: '' }))
  return { id, kind, name, x, y, ports, gateway: '', routes: [] }
}

export function makePreset(preset: Preset = 'working'): Topology {
  if (preset === 'empty') return { devices: [], links: [] }
  const a = makeDevice('pc1', 'pc', 'PC-A', 65, 112)
  const s1 = makeDevice('sw1', 'switch', 'SW-1', 190, 112)
  const r1 = makeDevice('r1', 'router', 'R-1', 315, 112)
  const r2 = makeDevice('r2', 'router', 'R-2', 445, 112)
  const s2 = makeDevice('sw2', 'switch', 'SW-2', 570, 112)
  const b = makeDevice('pc2', 'pc', 'PC-B', 695, 112)
  a.ports[0].address = '192.168.10.10/24'; a.gateway = preset === 'gateway' ? '192.168.10.254' : '192.168.10.1'
  b.ports[0].address = '192.168.20.10/24'; b.gateway = '192.168.20.1'
  r1.ports[0].address = '192.168.10.1/24'; r1.ports[1].address = '10.0.0.1/30'
  r2.ports[0].address = '10.0.0.2/30'; r2.ports[1].address = '192.168.20.1/24'
  if (preset !== 'route') r1.routes = [{ network: '192.168.20.0/24', nextHop: '10.0.0.2' }]
  r2.routes = [{ network: '192.168.10.0/24', nextHop: '10.0.0.1' }]
  const link = (id: string, d1: LabDevice, p1: string, d2: LabDevice, p2: string): LabLink => ({ id, a: { device: d1.id, port: p1 }, b: { device: d2.id, port: p2 }, up: !(preset === 'cable' && id === 'l3') })
  return { devices: [a, s1, r1, r2, s2, b], links: [link('l1', a, 'eth0', s1, 'p1'), link('l2', s1, 'p2', r1, 'eth0'), link('l3', r1, 'eth1', r2, 'eth0'), link('l4', r2, 'eth1', s2, 'p1'), link('l5', s2, 'p2', b, 'eth0')] }
}

type ArpMatch = { device: LabDevice; port: LabPort; path: string[]; switches: LabDevice[] }
/** Flood through connected switches only; routers and PCs are L2 boundaries. */
function arp(topology: Topology, from: Endpoint, target: number): ArpMatch[] {
  const queue: { endpoint: Endpoint; path: string[]; switches: LabDevice[] }[] = [{ endpoint: from, path: [], switches: [] }]
  const seen = new Set<string>(); const matches: ArpMatch[] = []
  while (queue.length) {
    const { endpoint, path, switches } = queue.shift()!
    if (seen.has(endpointKey(endpoint))) continue
    seen.add(endpointKey(endpoint))
    const cable = topology.links.find(l => l.up && (sameEndpoint(l.a, endpoint) || sameEndpoint(l.b, endpoint)))
    if (!cable) continue
    const remote = sameEndpoint(cable.a, endpoint) ? cable.b : cable.a
    if (seen.has(endpointKey(remote))) continue
    seen.add(endpointKey(remote))
    const device = topology.devices.find(d => d.id === remote.device)
    const port = device?.ports.find(p => p.id === remote.port)
    if (!device || !port) continue
    const nextPath = [...path, cable.id]
    if (device.kind === 'switch') {
      for (const p of device.ports) if (p.id !== port.id) queue.push({ endpoint: { device: device.id, port: p.id }, path: nextPath, switches: [...switches, device] })
    } else if (device.id !== from.device && parseCidr(port.address)?.ip === target) {
      matches.push({ device, port, path: nextPath, switches })
    }
  }
  return matches
}

export function connectedRoutes(device: LabDevice) {
  return device.ports.flatMap(port => { const cidr = parseCidr(port.address); return cidr ? [{ network: `${formatIp(cidr.network)}/${cidr.prefix}`, nextHop: 'On-link', port: port.id }] : [] })
}

function chooseRoute(device: LabDevice, destination: number) {
  const connected = device.ports.flatMap(port => {
    const cidr = parseCidr(port.address)
    return cidr && contains(cidr, destination) ? [{ prefix: cidr.prefix, port, next: destination, network: `${formatIp(cidr.network)}/${cidr.prefix}`, direct: true }] : []
  })
  const statics = device.routes.flatMap(route => {
    const cidr = parseCidr(route.network); const next = ipv4(route.nextHop)
    if (!cidr || next === null || !contains(cidr, destination)) return []
    // A directly reachable next hop is required in this simplified model.
    const port = device.ports.filter(p => contains(parseCidr(p.address), next)).sort((a,b) => (parseCidr(b.address)?.prefix ?? 0) - (parseCidr(a.address)?.prefix ?? 0))[0]
    return [{ prefix: cidr.prefix, port, next, network: route.network, direct: false }]
  })
  return [...connected, ...statics].sort((a,b) => b.prefix - a.prefix || Number(b.direct) - Number(a.direct))[0]
}

export function simulatePing(topology: Topology, sourceId: string, destinationId: string): PingResult {
  const steps: Step[] = []
  const emit = (layer: Step['layer'], device: LabDevice | undefined, message: string, links: string[] = [], origin = device?.id ?? '') => steps.push({ layer, device: device?.id ?? '', message: device ? `${device.name}: ${message}` : message, links, origin })
  const fail = (device: LabDevice | undefined, message: string) => { emit('DROP', device, message); return false }
  const source = topology.devices.find(d => d.id === sourceId && d.kind === 'pc')
  const destination = topology.devices.find(d => d.id === destinationId && d.kind === 'pc')
  const sourceIp = parseCidr(source?.ports[0].address ?? '')
  const destIp = parseCidr(destination?.ports[0].address ?? '')
  if (!source || !destination || source === destination || !sourceIp || !destIp) { fail(source, 'Choose two different PCs with valid IPv4/CIDR addresses.'); return { ok: false, steps } }
  if (sourceIp.ip === destIp.ip) { fail(source, 'Source and destination have the same IPv4 address.'); return { ok: false, steps } }

  function travel(start: LabDevice, end: LabDevice, target: number, reply: boolean) {
    let current = start; let ttl = 16
    const packet = reply ? 'Echo reply' : 'Echo request'
    emit('ICMP', current, `${packet} to ${formatIp(target)} (TTL ${ttl}).`)
    while (true) {
      if (current.id === end.id) { emit('ICMP', current, `${packet} delivered.`); return true }
      let port: LabPort | undefined; let next: number
      if (current.kind === 'pc') {
        if (current.id !== start.id) return fail(current, 'Packet arrived at the wrong host; a PC cannot forward IP traffic.')
        port = current.ports[0]
        const config = parseCidr(port.address)
        if (!config) return fail(current, 'Invalid interface IPv4/CIDR.')
        if (contains(config, target)) { next = target; emit('IP', current, `Destination is on-link (${formatIp(config.network)}/${config.prefix}).`) }
        else {
          const gateway = ipv4(current.gateway)
          if (gateway === null || !contains(config, gateway) || gateway === config.ip) return fail(current, 'Default gateway is missing, invalid, or not on the local subnet.')
          next = gateway; emit('IP', current, `Remote subnet; send via gateway ${formatIp(next)}.`)
        }
      } else {
        if (--ttl <= 0) return fail(current, 'TTL expired (possible routing loop).')
        const route = chooseRoute(current, target)
        if (!route) return fail(current, `No route to ${formatIp(target)}.`)
        if (!route.port) return fail(current, `Route ${route.network} has an unreachable next hop ${formatIp(route.next)}.`)
        port = route.port; next = route.next
        if (parseCidr(port.address)?.ip === next) return fail(current, 'Next hop is the router’s own interface.')
        emit('IP', current, `Longest prefix match ${route.network} → ${port.id}, ${route.direct ? 'directly connected' : `via ${formatIp(next)}`} (TTL ${ttl}).`)
      }
      emit('ARP', current, `Who has ${formatIp(next)}? Broadcast on ${port.id}.`)
      const matches = arp(topology, { device: current.id, port: port.id }, next)
      if (matches.length === 0) return fail(current, `No ARP reply from ${formatIp(next)}. Check link, VLAN-free segment, and peer address.`)
      if (matches.length > 1) return fail(current, `Conflicting ARP replies for ${formatIp(next)} (duplicate IP).`)
      const match = matches[0]
      emit('ARP', match.device, `ARP reply: ${formatIp(next)} is on ${match.port.id}.`, [...match.path].reverse())
      for (const sw of match.switches) emit('L2', sw, 'Forward the Ethernet frame within the LAN.', match.path, current.id)
      emit('ICMP', current, `Transmit ${packet.toLowerCase()} to ${match.device.name}.`, match.path)
      current = match.device
    }
  }

  if (!travel(source, destination, destIp.ip, false)) return { ok: false, steps }
  if (!travel(destination, source, sourceIp.ip, true)) return { ok: false, steps }
  emit('ICMP', source, 'Ping successful: echo request and echo reply completed.')
  return { ok: true, steps }
}
