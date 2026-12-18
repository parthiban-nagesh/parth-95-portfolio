import { useEffect, useRef, useState } from 'react'
import { content } from '../data/content'
import { startDoom } from '../lib/doom'

function DoomScreen() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const input = useRef<Awaited<ReturnType<typeof startDoom>>>(undefined)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const game = content.doom

  useEffect(() => {
    const controller = new AbortController()
    const canvas = canvasRef.current!
    startDoom(canvas, game.engineUrl, controller.signal).then((controls) => {
      if (!controller.signal.aborted) {
        input.current = controls
        setStatus('ready')
      }
    }).catch((error: unknown) => {
      if (!controller.signal.aborted) {
        console.error('DOOM could not start', error)
        setStatus('error')
      }
    })
    return () => { controller.abort(); input.current = undefined }
  }, [game.engineUrl])

  return <>
    <div className="doom-screen">
      <canvas ref={canvasRef} width="640" height="400" tabIndex={0} aria-label={game.canvasLabel} onPointerDown={() => canvasRef.current?.focus()} />
      {status !== 'ready' && <p className="doom-message" role={status === 'error' ? 'alert' : 'status'}>{status === 'error' ? game.errorText : game.loadingText}</p>}
    </div>
    <div className="doom-gamepad" aria-label="Game controls">
      {game.buttons.map(({ label, key }) => <button type="button" key={label} disabled={status !== 'ready'}
        onPointerDown={(event) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); input.current?.setKey(key, true) }}
        onPointerUp={() => input.current?.setKey(key, false)} onPointerCancel={() => input.current?.setKey(key, false)} onLostPointerCapture={() => input.current?.setKey(key, false)}
        onKeyDown={(event) => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); event.stopPropagation(); input.current?.setKey(key, true) } }}
        onKeyUp={() => input.current?.setKey(key, false)} onBlur={() => input.current?.setKey(key, false)}>{label}</button>)}
    </div>
  </>
}

export function DoomGame() {
  const [session, setSession] = useState(0)
  const game = content.doom
  return <div className="doom-app">
    <div className="app-toolbar doom-toolbar">
      <button type="button" onClick={() => setSession((previous) => previous + 1)}>{game.restartLabel}</button>
      <a href={game.playUrl} target="_blank" rel="noreferrer">{game.openLabel}</a>
      <a href={game.sourceUrl} target="_blank" rel="noreferrer">{game.credit}</a>
    </div>
    <p className="doom-controls">{game.controls}</p>
    <DoomScreen key={session} />
  </div>
}