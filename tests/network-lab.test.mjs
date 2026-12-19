import test from 'node:test'
import assert from 'node:assert/strict'
import { ipv4, parseCidr, makePreset, simulatePing, makeDevice } from '../src/lib/networkLab.ts'

test('IPv4 and CIDR validation', () => {
  assert.equal(ipv4('255.255.255.255'), 4294967295)
  assert.equal(ipv4('192.168.256.1'), null)
  assert.equal(parseCidr('10.1.2.3/33'), null)
  assert.equal(parseCidr('10.1.2.3/0').network, 0)
  assert.equal(parseCidr('192.168.20.10/24').network, ipv4('192.168.20.0'))
})

test('routed ping completes an echo request and return path', () => {
  const result = simulatePing(makePreset(), 'pc1', 'pc2')
  assert.equal(result.ok, true)
  assert.ok(result.steps.some(s => s.message.includes('Echo request delivered')))
  assert.ok(result.steps.some(s => s.message.includes('Echo reply delivered')))
  assert.ok(result.steps.some(s => s.layer === 'L2'))
  assert.ok(result.steps.some(s => s.message.includes('Longest prefix match 192.168.20.0/24')))
  assert.ok(result.steps.some(s => s.links.includes('l3')))
})

for (const [preset, message] of [['gateway', /No ARP reply/], ['route', /No route/], ['cable', /No ARP reply/]]) {
  test(`${preset} failure is explained`, () => {
    const result = simulatePing(makePreset(preset), 'pc1', 'pc2')
    assert.equal(result.ok, false)
    assert.equal(result.steps.at(-1).layer, 'DROP')
    assert.match(result.steps.at(-1).message, message)
  })
}

test('repairing the missing route restores connectivity', () => {
  const topology = makePreset('route')
  topology.devices.find(d => d.id === 'r1').routes.push({ network: '192.168.20.0/24', nextHop: '10.0.0.2' })
  assert.equal(simulatePing(topology, 'pc1', 'pc2').ok, true)
})

test('reply fails when return route is missing', () => {
  const topology = makePreset()
  topology.devices.find(d => d.id === 'r2').routes = []
  const result = simulatePing(topology, 'pc1', 'pc2')
  assert.equal(result.ok, false)
  assert.ok(result.steps.some(s => s.message.includes('Echo request delivered')))
  assert.match(result.steps.at(-1).message, /No route/)
})

test('more specific static route wins and loops expire at TTL zero', () => {
  const topology = makePreset()
  topology.devices.find(d => d.id === 'r2').routes.push({ network: '192.168.20.10/32', nextHop: '10.0.0.1' })
  const result = simulatePing(topology, 'pc1', 'pc2')
  assert.equal(result.ok, false)
  assert.match(result.steps.at(-1).message, /TTL expired/)
})

test('same-subnet PC traffic stays on the switch without a gateway', () => {
  const topology = makePreset()
  const pc = makeDevice('pc3', 'pc', 'PC-C', 100, 190)
  pc.ports[0].address = '192.168.10.30/24'
  topology.devices.push(pc)
  topology.devices.find(d => d.id === 'pc1').gateway = ''
  topology.links.push({ id:'extra', a:{device:'pc3',port:'eth0'}, b:{device:'sw1',port:'p3'}, up:true })
  const result = simulatePing(topology, 'pc1', 'pc3')
  assert.equal(result.ok, true)
  assert.ok(!result.steps.some(s => s.device === 'r1'))
})
