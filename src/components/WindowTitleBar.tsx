import type { HTMLAttributes } from 'react'

type WindowTitleBarProps = {
  title: string
  titleId: string
  onClose?: () => void
  dragHandlers?: HTMLAttributes<HTMLElement>
  icon?: string
  onMinimize?: () => void
  onMaximize?: () => void
  maximized?: boolean
  minimized?: boolean
}

export function WindowTitleBar({ title, titleId, onClose, dragHandlers, icon = 'directory_open_cabinet-0.png', onMinimize, onMaximize, maximized, minimized }: WindowTitleBarProps) {
  return (
    <header {...dragHandlers} className="title-bar draggable-title-bar">
      <img
        className="window-icon"
        src={`${import.meta.env.BASE_URL}icons/win95/${icon}`}
        alt=""
        onError={(event) => {
          const fallback = `${import.meta.env.BASE_URL}icons/win95/computer-0.png`
          if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback
        }}
      />
      <span className="window-title" id={titleId}>{title}</span>
      {onMinimize && <button className="window-control" type="button" onClick={onMinimize} aria-label={minimized ? `Restore minimized ${title}` : `Minimize ${title}`}><span className="control-glyph glyph-minimize" aria-hidden="true" /></button>}
      {onMaximize && <button className="window-control" type="button" onClick={onMaximize} aria-label={maximized ? `Restore ${title}` : `Maximize ${title}`}><span className="control-glyph glyph-maximize" aria-hidden="true" /></button>}
      {onClose ? (
        <button className="window-close" type="button" onClick={onClose} aria-label={`Close ${title}`}>
          <span className="control-glyph glyph-close" aria-hidden="true" />
        </button>
      ) : (
        <span className="window-caption">Personal collection</span>
      )}
    </header>
  )
}


