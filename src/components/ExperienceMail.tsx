import { useState } from 'react'
import { content } from '../data/content'

function messageText(text: string) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, index) => {
    if (!/^https?:\/\//.test(part)) return part
    const url = part.replace(/[.,!?;:)]+$/, '')
    return <span key={index}><a href={url} target="_blank" rel="noreferrer">{url}</a>{part.slice(url.length)}</span>
  })
}

export function ExperienceMail() {
  const mail = content.experience
  const folders = Object.entries(mail.folders)
  const [folder, setFolder] = useState(folders[0]?.[0] ?? '')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const messages = mail.messages.filter((message) => message.folder === folder)
  const selected = messages.find((message) => message.id === selectedId) ?? messages[0]

  return <div className="mail-app">
    <div className="app-toolbar"><img src={`${import.meta.env.BASE_URL}icons/win95/mailbox_world-0.png`} alt="" width="20" height="20" />{content.sections.experience.description}</div>
    <div className="mail-layout">
      <nav className="mail-folders" aria-label="Mail folders">
        {folders.map(([id, label]) => <button type="button" key={id} aria-pressed={id === folder} onClick={() => { setFolder(id); setSelectedId(null) }}><img src={`${import.meta.env.BASE_URL}icons/win95/mailnews_12-0.png`} alt="" />{label} <span>{mail.messages.filter((message) => message.folder === id).length}</span></button>)}
      </nav>
      <div className="mail-panes">
        <div className="mail-list" aria-label="Experience entries">
          <div className="mail-columns">{mail.columns.map((label) => <span key={label}>{label}</span>)}</div>
          {messages.map((message) => <button className="mail-row" type="button" key={message.id} aria-pressed={selected?.id === message.id} onClick={() => setSelectedId(message.id)}><span>{message.from}</span><span>{message.subject}</span><span>{message.date || '—'}</span></button>)}
          {!messages.length && <p className="mail-empty">{mail.emptyFolder}</p>}
        </div>
        <article className="mail-reader" aria-label="Selected experience">
          {selected ? <><header><h1>{selected.subject}</h1><p><b>{mail.columns[0]}:</b> {selected.from}</p>{selected.date && <p><b>{mail.columns[2]}:</b> {selected.date}</p>}</header><div>{selected.body.map((paragraph, index) => <p key={index}>{messageText(paragraph)}</p>)}</div></> : <p>{mail.noSelection}</p>}
        </article>
      </div>
    </div>
  </div>
}
