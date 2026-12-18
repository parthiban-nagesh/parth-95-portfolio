import { useEffect, useRef, useState } from 'react'
import { content } from '../data/content'
import type { WindowId } from '../data/sections'

type Launcher = { id: WindowId; title: string; icon: string }
type Task = Launcher & { active: boolean; minimized: boolean }

export function Taskbar({ tasks, launchers, onOpen, onTaskClick }: {
  tasks: Task[]; launchers: Launcher[]; onOpen: (id: WindowId) => void; onTaskClick: (id: WindowId) => void
}) {
  const [startOpen, setStartOpen] = useState(false)
  const [now, setNow] = useState(() => new Date())
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setStartOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])

  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  return <footer className="taskbar" ref={rootRef} aria-label="Desktop taskbar" onKeyDown={(event) => { if (event.key === 'Escape') setStartOpen(false) }}>
    <button className="start-button" type="button" aria-expanded={startOpen} aria-controls="start-menu" onClick={() => setStartOpen(!startOpen)}><img src={`${import.meta.env.BASE_URL}icons/win95/portfolio-mark.svg`} alt="" /><b>{content.desktop.start}</b></button>
    {startOpen && <nav id="start-menu" className="start-menu" aria-label="Start menu"><div className="start-brand">{content.site.title}</div><div className="start-menu-items"><p>{content.desktop.programs}</p>{launchers.map((item) => <button key={item.id} type="button" onClick={() => { onOpen(item.id); setStartOpen(false) }}><img src={`${import.meta.env.BASE_URL}icons/win95/${item.icon}`} alt="" /><span>{item.title}</span></button>)}<div className="start-menu-footer">{content.desktop.startDescription}</div></div></nav>}
    <div className="task-buttons" aria-label="Open windows">{tasks.map((task) => <button type="button" className="task-button" key={task.id} aria-pressed={task.active && !task.minimized} aria-label={`${task.active && !task.minimized ? 'Minimize' : task.minimized ? 'Restore' : 'Switch to'} ${task.title}`} onClick={() => onTaskClick(task.id)}><img src={`${import.meta.env.BASE_URL}icons/win95/${task.icon}`} alt="" /><span>{task.title}</span></button>)}</div>
    <time className="taskbar-clock" dateTime={now.toISOString()} title={now.toLocaleDateString()} aria-label={`Current time ${time}`}>{time}</time>
  </footer>
}
