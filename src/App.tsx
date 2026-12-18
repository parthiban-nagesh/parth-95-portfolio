import { useEffect, useRef, useState } from 'react'
import { DesktopWindow } from './components/DesktopWindow'
import { NotepadWindow } from './components/NotepadWindow'
import { SectionContent } from './components/SectionContent'
import { DesktopShortcut } from './components/DesktopShortcut'
import { Taskbar } from './components/Taskbar'
import { sections } from './data/sections'
import { content } from './data/content'
import type { WindowId } from './data/sections'
import './App.css'
import './styles/notepad.css'
import './styles/scrollbars.css'
import './styles/word.css'
import './styles/taskbar.css'
import './styles/mail.css'
import './styles/doom.css'

const shortcuts = [
  { id: 'computer' as const, ...content.desktop.computer },
  ...sections,
  { id: 'welcome' as const, ...content.desktop.welcome },
]

function App() {
  // Creation order keeps taskbar buttons stable; stack order controls overlap.
  const [openWindows, setOpenWindows] = useState<WindowId[]>(['computer', 'welcome'])
  const [windowStack, setWindowStack] = useState<WindowId[]>(['computer', 'welcome'])
  const [minimizedWindows, setMinimizedWindows] = useState<WindowId[]>([])
  const [selectedIcon, setSelectedIcon] = useState<WindowId | null>(null)
  const shortcutRefs = useRef<Partial<Record<WindowId, HTMLButtonElement | null>>>({})
  const [notepadHasOpened, setNotepadHasOpened] = useState(true)
  const activeWindow = windowStack.filter((id) => !minimizedWindows.includes(id)).at(-1)

  useEffect(() => { document.title = content.site.title }, [])

  function activate(id: WindowId) {
    setWindowStack((previous) => previous.at(-1) === id ? previous : [...previous.filter((item) => item !== id), id])
  }

  function openWindow(id: WindowId) {
    if (id === 'welcome') setNotepadHasOpened(true)
    setOpenWindows((previous) => previous.includes(id) ? previous : [...previous, id])
    setMinimizedWindows((previous) => previous.filter((item) => item !== id))
    setSelectedIcon(id)
    activate(id)
    document.getElementById(id === 'welcome' ? 'notepad-title' : `title-${id}`)?.closest<HTMLElement>('header')?.focus({ preventScroll: true })
  }

  function closeWindow(id: WindowId) {
    setOpenWindows((previous) => previous.filter((item) => item !== id))
    setWindowStack((previous) => previous.filter((item) => item !== id))
    setMinimizedWindows((previous) => previous.filter((item) => item !== id))
    shortcutRefs.current[id]?.focus({ preventScroll: true })
  }

  function minimize(id: WindowId) {
    setMinimizedWindows((previous) => previous.includes(id) ? previous : [...previous, id])
  }

  function taskClick(id: WindowId) {
    if (activeWindow === id && !minimizedWindows.includes(id)) minimize(id)
    else openWindow(id)
  }

  return (
    <div className="desktop" onPointerDown={(event) => { if (event.target === event.currentTarget) setSelectedIcon(null) }}>
      <div className="desktop-scenery" aria-hidden="true" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}backgrounds/desktop-teal.webp")` }} />
      <main className="desktop-launchers" aria-label="Personal website sections" onPointerDown={(event) => { if (event.target === event.currentTarget) setSelectedIcon(null) }}>
        {shortcuts.map((shortcut) => <DesktopShortcut key={shortcut.id} title={shortcut.title} icon={shortcut.icon} selected={selectedIcon === shortcut.id} onSelect={() => setSelectedIcon(shortcut.id)} buttonRef={(node) => { shortcutRefs.current[shortcut.id] = node }} onOpen={() => openWindow(shortcut.id)} controls={openWindows.includes(shortcut.id) ? `window-${shortcut.id}` : undefined} />)}
      </main>
      {openWindows.filter((id) => id !== 'welcome').map((id, index) => {
        const section = sections.find((item) => item.id === id)
        return <DesktopWindow key={id} id={id} title={section?.appTitle ?? content.desktop.computer.title} icon={section?.icon ?? content.desktop.computer.icon} active={activeWindow === id} minimized={minimizedWindows.includes(id)} onMinimize={() => minimize(id)} zIndex={windowStack.indexOf(id) + 2} orderHint={index} onActivate={() => activate(id)} onClose={() => closeWindow(id)} status={id === 'computer' ? `${sections.length} ${content.desktop.sectionCountLabel}` : section?.description ?? ''}>
          {section ? <SectionContent section={section} /> : <>
            <div className="app-toolbar"><span>{content.desktop.computerIntro}</span></div>
            <div className="computer-icons" aria-label="Portfolio sections">
              {sections.map((item) => <button type="button" className="explorer-shortcut" key={item.id} data-selected={selectedIcon === item.id} onFocus={() => setSelectedIcon(item.id)} onClick={() => openWindow(item.id)}><img src={`${import.meta.env.BASE_URL}icons/win95/${item.icon}`} alt="" /><span>{item.title}</span></button>)}
            </div>
          </>}
        </DesktopWindow>
      })}
      {notepadHasOpened && <NotepadWindow visible={openWindows.includes('welcome')} active={activeWindow === 'welcome'} minimized={minimizedWindows.includes('welcome')} onMinimize={() => minimize('welcome')} zIndex={windowStack.indexOf('welcome') + 2} onActivate={() => activate('welcome')} onClose={() => closeWindow('welcome')} />}
      <Taskbar launchers={shortcuts} tasks={openWindows.map((id) => ({ ...shortcuts.find((item) => item.id === id)!, active: activeWindow === id, minimized: minimizedWindows.includes(id) }))} onOpen={openWindow} onTaskClick={taskClick} />
    </div>
  )
}

export default App
