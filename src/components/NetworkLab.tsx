import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { connectedRoutes, endpointKey, makeDevice, makePreset, parseCidr, portConnected, simulatePing } from '../lib/networkLab'
import type { DeviceKind, Endpoint, LabDevice, PingResult, Preset, Topology } from '../lib/networkLab'
import '../styles/networkLab.css'

const deviceIcons: Record<DeviceKind, string> = { pc: 'computer-0.png', switch: 'decpsmw4_printserver-0.png', router: 'modemui_703-0.png' }

const BOARD_WIDTH = 760
const BOARD_HEIGHT = 236
const presets: { id: Preset; label: string; hint: string }[] = [
  { id: 'working', label: 'Two routed networks', hint: 'Ping PC-B from PC-A. Two routers exchange traffic through static routes.' },
  { id: 'gateway', label: 'Fault: wrong gateway', hint: 'PC-A cannot reach its gateway. Inspect its IPv4 configuration and the first router.' },
  { id: 'route', label: 'Fault: missing route', hint: 'A router lacks a route to the remote LAN. Inspect both routing tables.' },
  { id: 'cable', label: 'Fault: disconnected link', hint: 'The inter-router cable is down. Inspect the link controls and restore it.' },
  { id: 'empty', label: 'Blank topology', hint: 'Add devices, connect spare ports, and configure addresses to build your own network.' },
]

export function NetworkLab() {
  const [topology, setTopology] = useState<Topology>(() => makePreset())
  const [selected, setSelected] = useState('pc1')
  const [preset, setPreset] = useState<Preset>('working')
  const [first, setFirst] = useState('')
  const [second, setSecond] = useState('')
  const [selectedLink, setSelectedLink] = useState('l3')
  const [source, setSource] = useState('pc1')
  const [destination, setDestination] = useState('pc2')
  const [result, setResult] = useState<PingResult | null>(null)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const serial = useRef(1)
  const drag = useRef<{ id: string; pointerId: number; x: number; y: number; startX: number; startY: number } | null>(null)
  const logRef = useRef<HTMLDivElement>(null)

  const node = topology.devices.find(d => d.id === selected)
  const pcs = topology.devices.filter(d => d.kind === 'pc')
  const src = pcs.some(p => p.id === source) ? source : pcs[0]?.id ?? ''
  const dst = pcs.some(p => p.id === destination && p.id !== src) ? destination : pcs.find(p => p.id !== src)?.id ?? ''
  const free = topology.devices.flatMap(d => d.ports.filter(p => !portConnected(topology, {device:d.id, port:p.id})).map(p => ({ device: d.id, port: p.id, label: `${d.name} / ${p.id}` })))
  const portA = free.find(p => endpointKey(p) === first)
  const portB = free.find(p => endpointKey(p) === second)
  const activeLink = topology.links.find(l => l.id === selectedLink) ?? topology.links[0]
  const activeStep = result?.steps[step]
  // Follow the ordered Ethernet path so reply packets travel in the opposite direction.
  const flowDirections = new Map<string, 'forward' | 'reverse'>()
  let flowNode = activeStep?.origin
  for (const id of activeStep?.links ?? []) {
    const cable = topology.links.find(link => link.id === id)
    if (!cable || !flowNode) break
    if (cable.a.device === flowNode) { flowDirections.set(id, 'forward'); flowNode = cable.b.device }
    else if (cable.b.device === flowNode) { flowDirections.set(id, 'reverse'); flowNode = cable.a.device }
    else break
  }
  const done = !!result && step >= result.steps.length - 1

  useEffect(() => {
    if (!playing || !result || done) return
    const timer = window.setTimeout(() => setStep(n => Math.min(n + 1, result.steps.length - 1)), 420)
    return () => window.clearTimeout(timer)
  }, [playing, result, step, done])
  useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight }, [step, result])

  function clearTrace() { setPlaying(false); setResult(null); setStep(0) }
  function edit(transform: (previous: Topology) => Topology) { clearTrace(); setTopology(transform) }
  function changeNode(update: (d: LabDevice) => LabDevice) { edit(t => ({ ...t, devices: t.devices.map(d => d.id === selected ? update(d) : d) })) }
  function loadPreset(id: Preset) {
    setPreset(id); edit(() => makePreset(id)); setSelected(id === 'empty' ? '' : 'pc1'); setSelectedLink('l3'); setSource('pc1'); setDestination('pc2'); setFirst(''); setSecond('')
  }
  function add(kind: DeviceKind) {
    const id = `new${serial.current++}`
    const number = topology.devices.filter(d => d.kind === kind).length + 1
    const slot = Math.max(0, topology.devices.length - 6)
    const device = makeDevice(id, kind, `${kind === 'pc' ? 'PC' : kind === 'router' ? 'R' : 'SW'}-${number}`, 75 + (slot % 6) * 120, topology.devices.length < 6 ? 105 : 190)
    edit(t => ({ ...t, devices: [...t.devices, device] })); setSelected(id)
  }
  function connect() {
    if (!portA || !portB || portA.device === portB.device) return
    const strip = (p: Endpoint): Endpoint => ({device: p.device, port: p.port})
    const id = `cable${serial.current++}`
    edit(t => ({...t, links: [...t.links, { id, a: strip(portA), b: strip(portB), up: true }]})); setSelectedLink(id); setFirst(''); setSecond('')
  }
  function label(endpoint: Endpoint) { return `${topology.devices.find(d => d.id === endpoint.device)?.name ?? '?'}:${endpoint.port}` }
  function moveStart(event: PointerEvent<HTMLButtonElement>, device: LabDevice) {
    if (event.button !== 0) return
    setSelected(device.id)
    drag.current = { id: device.id, pointerId: event.pointerId, x: event.clientX, y: event.clientY, startX: device.x, startY: device.y }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function moveNode(event: PointerEvent<HTMLButtonElement>) {
    const d = drag.current
    if (!d || d.pointerId !== event.pointerId) return
    const x = Math.max(52, Math.min(BOARD_WIDTH - 52, d.startX + event.clientX - d.x)); const y = Math.max(42, Math.min(BOARD_HEIGHT - 42, d.startY + event.clientY - d.y))
    setTopology(t => ({ ...t, devices: t.devices.map(n => n.id === d.id ? { ...n, x, y } : n) }))
  }
  function runPing() { if (!src || !dst) return; setResult(simulatePing(topology, src, dst)); setStep(0); setPlaying(true) }

  return <div className="network-lab">
    <div className="lab-intro"><strong>Network Lab</strong><span>Build a small IPv4 network, configure its interfaces, and trace a simulated ICMP echo request and reply. All traffic is simulated locally in the browser.</span></div>
    <div className="lab-toolbar"><label>Scenario <select value={preset} onChange={e => loadPreset(e.target.value as Preset)}>{presets.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}</select></label><button onClick={() => loadPreset(preset)}>Reset</button><span className="lab-toolbar-spacer" />{(['pc','switch','router'] as const).map(kind => <button key={kind} disabled={topology.devices.length >= 12} onClick={() => add(kind)}>+ {kind === 'pc' ? 'PC' : kind[0].toUpperCase() + kind.slice(1)}</button>)}</div>
    <div className="lab-board-scroll"><div className="lab-board" style={{ width: BOARD_WIDTH, height: BOARD_HEIGHT }} aria-label="Editable network topology">
      {topology.devices.length === 0 && <div className="lab-board-empty">Add a PC, switch or router to start.</div>}
      {topology.links.map(link => {
        const a = topology.devices.find(d => d.id === link.a.device), b = topology.devices.find(d => d.id === link.b.device)
        if (!a || !b) return null
        const dx = b.x-a.x, dy = b.y-a.y
        return <div key={link.id} className={`lab-cable ${link.up ? '' : 'is-down'} ${activeStep?.links.includes(link.id) ? 'is-active' : ''} ${activeLink?.id === link.id ? 'is-selected' : ''}`} style={{left:a.x, top:a.y, width:Math.hypot(dx,dy), transform:`rotate(${Math.atan2(dy,dx)}rad)`}}><span className="lab-cable-label">{link.a.port} — {link.b.port}</span>{flowDirections.has(link.id) && <span key={`${link.id}-${step}`} aria-hidden="true" className={`lab-packet ${flowDirections.get(link.id)} ${playing && !done ? '' : 'paused'}`} />}</div>
      })}
      {topology.devices.map(device => <button key={device.id} type="button" className={`lab-node lab-${device.kind} ${activeStep?.device === device.id ? 'is-active' : ''}`} aria-pressed={selected === device.id} title={`${device.name} (${device.kind}) — select to configure, drag to move`} style={{left:device.x,top:device.y}} onClick={() => setSelected(device.id)} onPointerDown={e => moveStart(e,device)} onPointerMove={moveNode} onPointerUp={() => {drag.current=null}} onPointerCancel={() => {drag.current=null}} onKeyDown={e => { const delta: Record<string,[number,number]> = {ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}; if (!delta[e.key]) return; e.preventDefault(); const [dx,dy]=delta[e.key]; setTopology(t => ({...t,devices:t.devices.map(d=>d.id===device.id?{...d,x:Math.max(52,Math.min(BOARD_WIDTH-52,d.x+dx)),y:Math.max(42,Math.min(BOARD_HEIGHT-42,d.y+dy))}:d)})) }}><img className="lab-device-icon" src={`${import.meta.env.BASE_URL}icons/win95/${deviceIcons[device.kind]}`} alt="" width="32" height="32" draggable={false} /><strong>{device.name}</strong><small>{device.kind === 'pc' ? device.ports[0].address || 'Unconfigured' : device.kind === 'switch' ? 'Ethernet' : 'IPv4 router'}</small></button>)}
    </div></div>
    <div className="lab-legend"><span><i className="lab-key up" /> Link up</span><span><i className="lab-key down" /> Link down</span><span><i className="lab-key traffic" /> Active packet path</span><span className="lab-toolbar-spacer"/><span>Drag devices to reposition</span></div>
    <fieldset className="lab-ping"><legend>Packet simulation / ICMP ping</legend><p className="lab-note">{presets.find(p=>p.id===preset)?.hint}</p><div className="lab-toolbar lab-ping-toolbar"><label>Source <select value={src} onChange={e=>{setSource(e.target.value);clearTrace()}}><option value="" disabled>Select PC</option>{pcs.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label><label>Destination <select value={dst} onChange={e=>{setDestination(e.target.value);clearTrace()}}><option value="" disabled>Select PC</option>{pcs.filter(p=>p.id!==src).map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label><button disabled={!src||!dst} onClick={runPing}>▶ Send ping</button><button disabled={!result||done} onClick={()=>setPlaying(p=>!p)}>{playing&&!done?'Pause':'Play'}</button><button disabled={!result||done} onClick={()=>{setPlaying(false);setStep(n=>n+1)}}>Step ›</button><button disabled={!result} onClick={()=>{setPlaying(false);setStep(0)}}>Rewind</button></div>
      <div className="lab-trace-summary" role="status"><strong className={done?(result?.ok?'success':'failure'):''}>{!result?'Ready':done?(result.ok?'Ping successful':'Ping failed'):`Simulating · ${step+1}/${result.steps.length}`}</strong><span>{result&&done?`${result.steps.length} events`:result?'Follow the highlighted path':'Choose endpoints and send a ping'}</span></div><div ref={logRef} className="lab-trace" aria-label="Packet trace">{result ? result.steps.slice(0,step+1).map((entry,index)=><div className={`lab-trace-line ${entry.layer==='DROP'?'failure':''} ${index===step?'current':''}`} key={index}><span>{String(index+1).padStart(2,'0')}</span><b>{entry.layer}</b><span>{entry.message}</span></div>):<div className="lab-trace-placeholder">No packet trace yet.</div>}</div>
    </fieldset>
    <div className="lab-control-grid">
      <fieldset><legend>Device configuration</legend>{node ? <><div className="lab-form-row"><label>Name <input maxLength={18} value={node.name} onChange={e => changeNode(d=>({...d,name:e.target.value}))}/></label><button onClick={() => { edit(t => ({devices:t.devices.filter(d=>d.id!==node.id),links:t.links.filter(l=>l.a.device!==node.id&&l.b.device!==node.id)})); setSelected('') }}>Remove</button></div>
        {node.kind === 'switch' ? <p className="lab-note">Layer 2 switch. Connect its ports to join devices in one Ethernet broadcast domain.</p> : <><div className="lab-port-grid"><span>Interface</span><span>IPv4 / CIDR</span>{node.ports.map(port => <div key={port.id} className="lab-port-row"><label htmlFor={`lab-${node.id}-${port.id}`}>{port.id}</label><input id={`lab-${node.id}-${port.id}`} placeholder="Unconfigured" aria-invalid={!!port.address && !parseCidr(port.address)} value={port.address} onChange={e=>changeNode(d=>({...d,ports:d.ports.map(p=>p.id===port.id?{...p,address:e.target.value}:p)}))}/></div>)}</div>{node.kind==='pc'&&<label className="lab-gateway">Default gateway <input placeholder="192.168.10.1" value={node.gateway} onChange={e=>changeNode(d=>({...d,gateway:e.target.value}))}/></label>}</>}
        {node.kind==='router' && <div className="lab-routes"><strong>Routing table</strong><table><thead><tr><th>Destination</th><th>Next hop</th><th>Interface</th></tr></thead><tbody>{connectedRoutes(node).map(r=><tr key={`${r.network}-${r.port}`}><td>{r.network}</td><td>{r.nextHop}</td><td>{r.port}</td></tr>)}{node.routes.map((route,i)=><tr key={i}><td><input aria-label={`Route ${i+1} destination CIDR`} value={route.network} placeholder="0.0.0.0/0" onChange={e=>changeNode(d=>({...d,routes:d.routes.map((r,j)=>j===i?{...r,network:e.target.value}:r)}))}/></td><td><input aria-label={`Route ${i+1} next hop`} value={route.nextHop} placeholder="10.0.0.2" onChange={e=>changeNode(d=>({...d,routes:d.routes.map((r,j)=>j===i?{...r,nextHop:e.target.value}:r)}))}/></td><td><button aria-label={`Remove route ${i+1}`} onClick={()=>changeNode(d=>({...d,routes:d.routes.filter((_,j)=>j!==i)}))}>×</button></td></tr>)}</tbody></table><button onClick={()=>changeNode(d=>({...d,routes:[...d.routes,{network:'',nextHop:''}]}))}>+ Static route</button></div>}
      </> : <p className="lab-note">Select a device in the topology to inspect and configure it.</p>}</fieldset>
      <fieldset><legend>Link management</legend><label className="lab-stack">Port A<select value={portA?first:''} onChange={e=>setFirst(e.target.value)}><option value="">Choose a free port</option>{free.map(p=><option key={endpointKey(p)} value={endpointKey(p)}>{p.label}</option>)}</select></label><label className="lab-stack">Port B<select value={portB?second:''} onChange={e=>setSecond(e.target.value)}><option value="">Choose a free port</option>{free.filter(p=>p.device!==portA?.device).map(p=><option key={endpointKey(p)} value={endpointKey(p)}>{p.label}</option>)}</select></label><button disabled={!portA||!portB||portA.device===portB.device} onClick={connect}>Connect cable</button><hr/><label className="lab-stack">Existing cable<select value={activeLink?.id??''} onChange={e=>setSelectedLink(e.target.value)}><option value="" disabled>No cables</option>{topology.links.map(l=><option key={l.id} value={l.id}>{label(l.a)} ↔ {label(l.b)} ({l.up?'up':'down'})</option>)}</select></label><div className="lab-form-row"><button disabled={!activeLink} onClick={()=>activeLink&&edit(t=>({...t,links:t.links.map(l=>l.id===activeLink.id?{...l,up:!l.up}:l)}))}>{activeLink?.up?'Disable link':'Enable link'}</button><button disabled={!activeLink} onClick={()=>activeLink&&edit(t=>({...t,links:t.links.filter(l=>l.id!==activeLink.id)}))}>Disconnect</button></div></fieldset>
    </div>
    <p className="lab-note">Model scope: IPv4, single-port hosts, Ethernet switches without VLANs, connected and static routes with directly reachable next hops, simplified ARP, and ICMP. No real packets are sent. MAC learning, DHCP, NAT and dynamic routing are not modeled.</p>
  </div>
}
