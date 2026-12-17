import { useEffect, useRef, useState } from 'react'
import { useWindowDrag } from '../hooks/useWindowDrag'
import { WindowTitleBar } from './WindowTitleBar'
import { WindowDragOutline } from './WindowDragOutline'
import { content } from '../data/content'

const welcomeText = content.welcome.text

// React adaptation of Lars Magnus's Windows 95 Notepad:
// https://codepen.io/larsmagnus/pen/rKwYoX
export function NotepadWindow({ visible, active, onActivate, onClose, zIndex, minimized, onMinimize }: {
  visible: boolean
  active: boolean
  onActivate: () => void
  onClose: () => void
  zIndex?: number
  minimized: boolean
  onMinimize: () => void
}) {
  const movement = useWindowDrag()
  const frameRef = useRef<HTMLElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState(welcomeText)
  const [maximized, setMaximized] = useState(false)
  const [wrap, setWrap] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => { if (visible && !minimized) frameRef.current?.querySelector<HTMLElement>('.title-bar')?.focus({ preventScroll: true }) }, [visible, minimized])

  function findNext() {
    const input = inputRef.current
    if (!input || !search) return
    const start = text.toLowerCase().indexOf(search.toLowerCase(), input.selectionEnd)
    const match = start < 0 ? text.toLowerCase().indexOf(search.toLowerCase()) : start
    if (match >= 0) {
      input.focus()
      input.setSelectionRange(match, match + search.length)
    }
  }

  return (
    <>
    <section
      ref={frameRef} id="window-welcome" role="dialog" aria-modal="false" className="notepad-window" hidden={!visible} aria-labelledby="notepad-title"
      data-active={active} data-minimized={minimized} data-maximized={maximized}
      onPointerDownCapture={onActivate} onFocusCapture={onActivate}
      style={{ ...movement.style, ...(maximized ? { position: 'fixed', left: 8, top: 8, width: 'calc(100vw - 16px)', height: 'calc(100dvh - 56px)', margin: 0 } : {}), zIndex: zIndex ?? (active ? 5 : 1) }}
    >
      <WindowTitleBar
        title={content.welcome.windowTitle} titleId="notepad-title" icon="notepad_1-0.png"
        dragHandlers={maximized ? undefined : movement.titleBarProps}
        onClose={onClose} onMinimize={onMinimize}
        onMaximize={() => setMaximized(!maximized)} maximized={maximized} minimized={minimized}
      />
      {!minimized && <>
        <nav className="notepad-menu" aria-label="Notepad menus">
          <details name="notepad-menu"><summary><u>F</u>ile</summary><div className="notepad-dropdown">
            <button type="button" onClick={() => setText(welcomeText)}>Restore welcome text</button>
            <button type="button" onClick={onClose}>Close</button>
          </div></details>
          <details name="notepad-menu"><summary><u>E</u>dit</summary><div className="notepad-dropdown">
            <button type="button" onClick={() => { inputRef.current?.focus(); inputRef.current?.select() }}>Select all</button>
            <label><input type="checkbox" checked={wrap} onChange={(event) => setWrap(event.target.checked)} /> Word wrap</label>
          </div></details>
          <details name="notepad-menu"><summary><u>S</u>earch</summary><form className="notepad-dropdown search-menu" onSubmit={(event) => { event.preventDefault(); findNext() }}>
            <label>Find <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            <button type="submit">Find next</button>
          </form></details>
          <details name="notepad-menu" className="notepad-help"><summary><u>H</u>elp</summary><div className="notepad-dropdown">
            <p>{content.welcome.helpText}</p>
          </div></details>
        </nav>
        <textarea ref={inputRef} className="notepad-input" aria-label="Welcome note" spellCheck={false} wrap={wrap ? 'soft' : 'off'} value={text} onChange={(event) => setText(event.target.value)} />
        <div className="notepad-status">{text.length} characters · Session only</div>
        {!maximized && <button type="button" className="resize-grip" aria-label="Resize Notepad" title="Drag to resize, or use arrow keys" {...movement.resizeHandleProps} />}
      </>}
    </section>
    <WindowDragOutline bounds={movement.dragPreview} />
    </>
  )
}


