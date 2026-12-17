import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { useWindowDrag } from '../hooks/useWindowDrag'
import { WindowTitleBar } from './WindowTitleBar'
import { WindowDragOutline } from './WindowDragOutline'

export function DesktopWindow({ id, title, icon, active, minimized, zIndex, orderHint, onActivate, onClose, onMinimize, children, status }: {
  id: string; title: string; icon: string; active: boolean; zIndex: number; orderHint: number
  minimized: boolean; onMinimize: () => void
  onActivate: () => void; onClose: () => void; children: ReactNode; status: string
}) {
  const controls = useWindowDrag()
  const frameRef = useRef<HTMLElement>(null)
  const [offset] = useState(() => Math.min(orderHint, 4) * 22)
  const [maximized, setMaximized] = useState(false)

  useEffect(() => { if (!minimized) frameRef.current?.querySelector<HTMLElement>('.title-bar')?.focus({ preventScroll: true }) }, [minimized])

  const style = {
    '--window-offset': `${offset}px`, ...controls.style, zIndex,
    ...(maximized ? { position: 'fixed', left: 8, top: 8, width: 'calc(100vw - 16px)', height: 'calc(100dvh - 56px)', margin: 0 } : {}),
  } as CSSProperties

  return (
    <>
    <section ref={frameRef} id={`window-${id}`} className={`app-window app-${id}`} role="dialog" aria-modal="false" aria-labelledby={`title-${id}`} data-active={active} data-minimized={minimized}
      style={style} onPointerDownCapture={onActivate} onFocusCapture={onActivate}
      onKeyDown={(event) => { if (event.key === 'Escape') { event.stopPropagation(); onClose() } }}>
      <WindowTitleBar title={title} titleId={`title-${id}`} icon={icon}
        dragHandlers={maximized ? undefined : controls.titleBarProps} onClose={onClose}
        onMinimize={onMinimize} minimized={minimized}
        onMaximize={() => setMaximized(!maximized)} maximized={maximized} />
        <div className="app-content">{children}</div>
        <footer className="app-status"><span>{status}</span></footer>
        {!maximized && <button type="button" className="resize-grip" aria-label={`Resize ${title}`} title="Drag to resize, or focus and use arrow keys" {...controls.resizeHandleProps} />}
    </section>
    <WindowDragOutline bounds={controls.dragPreview} />
    </>
  )
}
