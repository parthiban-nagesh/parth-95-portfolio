import { useEffect, useRef, useState } from 'react'
import { desktopHeight } from '../lib/desktop'

type Point = { x: number; y: number }
type Drag = Point & { pointerId: number; left: number; top: number; offset: Point }

export function DesktopShortcut({ title, icon, onOpen, buttonRef, controls, selected, onSelect }: {
  title: string; icon: string; onOpen: () => void
  buttonRef: (node: HTMLButtonElement | null) => void; controls?: string
  selected: boolean; onSelect: () => void
}) {
  const elementRef = useRef<HTMLButtonElement | null>(null)
  const dragRef = useRef<Drag | null>(null)
  const suppressClick = useRef(false)
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    function constrainAfterResize() {
      const rect = elementRef.current?.getBoundingClientRect()
      if (!rect) return
      const left = Math.max(4, Math.min(rect.left, window.innerWidth - rect.width - 4))
      const top = Math.max(4, Math.min(rect.top, desktopHeight() - rect.height - 4))
      setOffset((previous) => ({ x: previous.x + left - rect.left, y: previous.y + top - rect.top }))
    }
    window.addEventListener('resize', constrainAfterResize)
    return () => window.removeEventListener('resize', constrainAfterResize)
  }, [])

  function moveBy(dx: number, dy: number) {
    const rect = elementRef.current?.getBoundingClientRect()
    if (!rect) return
    const left = Math.max(4, Math.min(rect.left + dx, window.innerWidth - rect.width - 4))
    const top = Math.max(4, Math.min(rect.top + dy, desktopHeight() - rect.height - 4))
    setOffset((previous) => ({ x: previous.x + left - rect.left, y: previous.y + top - rect.top }))
  }

  function finishDrag() { dragRef.current = null; setDragging(false) }

  return (
    <button ref={(node) => { elementRef.current = node; buttonRef(node) }}
      className="desktop-shortcut" type="button" aria-haspopup="dialog" aria-controls={controls}
      data-selected={selected} data-dragging={dragging} style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }} onFocus={onSelect}
      title={`${title} — drag to move; Alt + arrows moves with keyboard`}
      onDragStart={(event) => event.preventDefault()}
      onPointerDown={(event) => {
        if (event.button !== 0 || !event.isPrimary) return
        onSelect()
        suppressClick.current = false
        const rect = event.currentTarget.getBoundingClientRect()
        dragRef.current = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, offset, pointerId: event.pointerId }
        event.currentTarget.focus({ preventScroll: true })
        event.currentTarget.setPointerCapture(event.pointerId)
        event.preventDefault()
      }}
      onPointerMove={(event) => {
        const start = dragRef.current
        if (!start || start.pointerId !== event.pointerId) return
        const dx = event.clientX - start.x
        const dy = event.clientY - start.y
        if (!suppressClick.current && Math.hypot(dx, dy) < 6) return
        suppressClick.current = true
        setDragging(true)
        const rect = event.currentTarget.getBoundingClientRect()
        const left = Math.max(4, Math.min(start.left + dx, window.innerWidth - rect.width - 4))
        const top = Math.max(4, Math.min(start.top + dy, desktopHeight() - rect.height - 4))
        setOffset({ x: start.offset.x + left - start.left, y: start.offset.y + top - start.top })
      }}
      onPointerUp={(event) => {
        finishDrag()
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
      }}
      onPointerCancel={finishDrag} onLostPointerCapture={finishDrag}
      onClick={(event) => {
        if (suppressClick.current && event.detail !== 0) { suppressClick.current = false; return }
        suppressClick.current = false
        onOpen()
      }}
      onKeyDown={(event) => {
        const directions: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
        const direction = directions[event.key]
        if (!event.altKey || !direction) return
        event.preventDefault()
        const step = event.shiftKey ? 32 : 8
        moveBy(direction[0] * step, direction[1] * step)
      }}>
      <img src={`${import.meta.env.BASE_URL}icons/win95/${icon}`} alt="" draggable={false} /><span>{title}</span>
    </button>
  )
}
