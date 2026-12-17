import { createPortal } from 'react-dom'

export function WindowDragOutline({ bounds }: { bounds: { left: number; top: number; width: number; height: number } | null }) {
  if (!bounds) return null
  return createPortal(<div className="window-drag-outline" aria-hidden="true" style={bounds} />, document.body)
}
