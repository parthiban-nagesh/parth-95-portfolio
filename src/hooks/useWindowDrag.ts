import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, HTMLAttributes } from 'react'
import { desktopHeight } from '../lib/desktop'

type Position = { left: number; top: number }
type DragStart = Position & { x: number; y: number; pointerId: number; width: number; height: number }
type Size = { width: number; height: number }
type ResizeStart = Size & { x: number; y: number; pointerId: number }

function keepOnScreen(position: Position, element: HTMLElement): Position {
  const { width, height } = element.getBoundingClientRect()
  return {
    left: Math.max(8, Math.min(position.left, window.innerWidth - width - 8)),
    top: Math.max(8, Math.min(position.top, desktopHeight() - height - 8)),
  }
}

export function useWindowDrag() {
  const [position, setPosition] = useState<Position | null>(null)
  const [size, setSize] = useState<Size | null>(null)
  const [dragPreview, setDragPreview] = useState<(Position & Size) | null>(null)
  const pendingPosition = useRef<Position | null>(null)
  const dragStart = useRef<DragStart | null>(null)
  const resizeStart = useRef<ResizeStart | null>(null)
  const windowElement = useRef<HTMLElement | null>(null)

  useEffect(() => {
    function handleResize() {
      const element = windowElement.current
      // Closed dialogs have no dimensions; clamp them when reopened/dragged.
      if (element && element.getClientRects().length) {
        setPosition((previous) => previous && keepOnScreen(previous, element))
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const titleBarProps: HTMLAttributes<HTMLElement> = {
    tabIndex: 0,
    title: 'Drag to move. When focused, use arrow keys; Shift moves faster.',
    onPointerDown(event) {
      if (event.button !== 0 || !event.isPrimary || (event.target as HTMLElement).closest('button')) return
      const element = event.currentTarget.parentElement
      if (!element) return
      const { left, top, width, height } = element.getBoundingClientRect()
      windowElement.current = element
      dragStart.current = { left, top, width, height, x: event.clientX, y: event.clientY, pointerId: event.pointerId }
      pendingPosition.current = null
      event.currentTarget.focus({ preventScroll: true })
      event.currentTarget.setPointerCapture(event.pointerId)
      event.preventDefault()
    },
    onPointerMove(event) {
      const start = dragStart.current
      const element = windowElement.current
      if (!start || !element || start.pointerId !== event.pointerId) return
      if (!pendingPosition.current && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 3) return
      const next = keepOnScreen({
        left: start.left + event.clientX - start.x,
        top: start.top + event.clientY - start.y,
      }, element)
      pendingPosition.current = next
      setDragPreview({ ...next, width: start.width, height: start.height })
    },
    onPointerUp(event) {
      if (dragStart.current?.pointerId !== event.pointerId) return
      if (pendingPosition.current) setPosition(pendingPosition.current)
      pendingPosition.current = null
      setDragPreview(null)
      dragStart.current = null
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
    },
    onPointerCancel() { dragStart.current = null; pendingPosition.current = null; setDragPreview(null) },
    onLostPointerCapture() { dragStart.current = null; pendingPosition.current = null; setDragPreview(null) },
    onKeyDown(event) {
      if (event.target !== event.currentTarget) return
      const directions: Record<string, [number, number]> = {
        ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
      }
      const direction = directions[event.key]
      const element = event.currentTarget.parentElement
      if (!direction || !element) return
      event.preventDefault()
      windowElement.current = element
      const { left, top } = element.getBoundingClientRect()
      const step = event.shiftKey ? 32 : 8
      setPosition(keepOnScreen({ left: left + direction[0] * step, top: top + direction[1] * step }, element))
    },
  }

  function resizeTo(width: number, height: number, element: HTMLElement) {
    const rect = element.getBoundingClientRect()
    const availableWidth = Math.max(1, window.innerWidth - rect.left - 8)
    const availableHeight = Math.max(1, desktopHeight() - rect.top - 8)
    setSize({
      width: Math.max(Math.min(280, availableWidth), Math.min(width, availableWidth)),
      height: Math.max(Math.min(240, availableHeight), Math.min(height, availableHeight)),
    })
  }

  const resizeHandleProps: HTMLAttributes<HTMLButtonElement> = {
    onPointerDown(event) {
      if (event.button !== 0 || !event.isPrimary) return
      const element = event.currentTarget.parentElement
      if (!element) return
      const rect = element.getBoundingClientRect()
      windowElement.current = element
      setPosition(keepOnScreen({ left: rect.left, top: rect.top }, element))
      resizeStart.current = { width: rect.width, height: rect.height, x: event.clientX, y: event.clientY, pointerId: event.pointerId }
      event.currentTarget.setPointerCapture(event.pointerId)
      event.preventDefault()
    },
    onPointerMove(event) {
      const start = resizeStart.current
      const element = windowElement.current
      if (!start || !element || start.pointerId !== event.pointerId) return
      resizeTo(start.width + event.clientX - start.x, start.height + event.clientY - start.y, element)
    },
    onPointerUp(event) {
      resizeStart.current = null
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    },
    onPointerCancel() { resizeStart.current = null },
    onLostPointerCapture() { resizeStart.current = null },
    onKeyDown(event) {
      const directions: Record<string, [number, number]> = {
        ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
      }
      const direction = directions[event.key]
      const element = event.currentTarget.parentElement
      if (!direction || !element) return
      event.preventDefault()
      windowElement.current = element
      const rect = element.getBoundingClientRect()
      setPosition(keepOnScreen({ left: rect.left, top: rect.top }, element))
      const step = event.shiftKey ? 32 : 8
      resizeTo(rect.width + direction[0] * step, rect.height + direction[1] * step, element)
    },
  }

  const style: CSSProperties = {
    ...(position ? { position: 'fixed', left: position.left, top: position.top, right: 'auto', bottom: 'auto', margin: 0 } : {}),
    ...size,
  }

  function constrainPosition(element: HTMLElement | null) {
    if (element) setPosition((previous) => previous && keepOnScreen(previous, element))
  }

  return { style, titleBarProps, resizeHandleProps, constrainPosition, dragPreview }
}
