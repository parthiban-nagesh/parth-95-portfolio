// Browser adapter for diekmann's wasm-fizzbuzz DOOM build.
// Engine source: https://github.com/diekmann/wasm-fizzbuzz/tree/main/doom
type DoomExports = WebAssembly.Exports & {
  main: () => void
  doom_loop_step: () => void
  add_browser_event: (type: number, key: number) => void
}

function gameKey(event: KeyboardEvent): number | undefined {
  const keys: Record<string, number> = {
    Enter: 13, Escape: 27, Space: 32, Tab: 9, Backspace: 127,
    ControlLeft: 157, ControlRight: 157, AltLeft: 184, AltRight: 184,
    ShiftLeft: 182, ShiftRight: 182,
    ArrowLeft: 172, ArrowUp: 173, ArrowRight: 174, ArrowDown: 175,
  }
  if (event.code in keys) return keys[event.code]
  if (/^Key[A-Z]$/.test(event.code)) return event.code.charCodeAt(3) + 32
  if (/^Digit[0-9]$/.test(event.code)) return event.code.charCodeAt(5)
  if (/^F([1-9]|1[0-2])$/.test(event.code)) return 186 + Number(event.code.slice(1))
}

export async function startDoom(canvas: HTMLCanvasElement, url: string, signal: AbortSignal) {
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas is unavailable')
  const memory = new WebAssembly.Memory({ initial: 108 })
  let pausedAt: number | null = null
  let pausedDuration = 0
  const log = (offset: number, length: number) => {
    console.debug('[DOOM]', new TextDecoder().decode(new Uint8Array(memory.buffer, offset, length)))
  }
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Engine download failed (' + response.status + ')')
  const { instance } = await WebAssembly.instantiate(await response.arrayBuffer(), {
    env: { memory },
    js: {
      js_console_log: log, js_stdout: log, js_stderr: log,
      js_milliseconds_since_start: () => (pausedAt ?? performance.now()) - pausedDuration,
      js_draw_screen: (offset: number) => {
        context.putImageData(new ImageData(new Uint8ClampedArray(memory.buffer, offset, 640 * 400 * 4), 640, 400), 0, 0)
      },
    },
  })
  if (signal.aborted) return
  const engine = instance.exports as DoomExports
  engine.main()
  const pressed = new Set<number>()
  function setKey(key: number, down: boolean) {
    if (down === pressed.has(key)) return
    engine.add_browser_event(down ? 0 : 1, key)
    if (down) pressed.add(key)
    else pressed.delete(key)
  }
  function releaseKeys() {
    for (const key of pressed) setKey(key, false)
  }
  function handleKey(event: KeyboardEvent) {
    const key = gameKey(event)
    if (key === undefined) return
    event.preventDefault()
    event.stopPropagation()
    setKey(key, event.type === 'keydown')
  }
  canvas.addEventListener('keydown', handleKey)
  canvas.addEventListener('keyup', handleKey)
  canvas.addEventListener('blur', releaseKeys)
  window.addEventListener('blur', releaseKeys)
  let frame = 0
  function step(now: number) {
    // Minimized windows retain the game without advancing its clock.
    if (document.visibilityState === 'visible' && canvas.getClientRects().length) {
      if (pausedAt !== null) {
        pausedDuration += now - pausedAt
        pausedAt = null
      }
      engine.doom_loop_step()
    } else {
      pausedAt ??= now
      releaseKeys()
    }
    frame = requestAnimationFrame(step)
  }
  function stop() {
    cancelAnimationFrame(frame)
    releaseKeys()
    canvas.removeEventListener('keydown', handleKey)
    canvas.removeEventListener('keyup', handleKey)
    canvas.removeEventListener('blur', releaseKeys)
    window.removeEventListener('blur', releaseKeys)
  }
  signal.addEventListener('abort', stop, { once: true })
  frame = requestAnimationFrame(step)
  canvas.focus({ preventScroll: true })
  return { setKey }
}
