import type { PortfolioSection } from '../data/sections'
import { content } from '../data/content'
import { WordDocument } from './WordDocument'
import { ExperienceMail } from './ExperienceMail'
import { DoomGame } from './DoomGame'
import { NetworkMonitor } from './NetworkMonitor'
import { NetworkLab } from './NetworkLab'

export function SectionContent({ section }: { section: PortfolioSection }) {
  switch (section.id) {
    case 'lab': return <NetworkLab />
    case 'network': return <NetworkMonitor />
    case 'about':
      return <div className="address-book">
        <div className="app-toolbar">{content.about.toolbar}</div>
        <div className="profile-card">
          <img className="profile-portrait" src={`${import.meta.env.BASE_URL}${content.about.portrait.src}`} alt={content.about.portrait.alt} width="136" height="136" />
          <div><p className="document-kicker">{content.about.kicker}</p><h1>{content.site.name}</h1><p>{content.about.greeting}</p><p><a href={content.about.linkedin.url} target="_blank" rel="noreferrer">{content.about.linkedin.label}</a></p></div>
        </div>
        <fieldset><legend>{content.about.heading}</legend>{content.about.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</fieldset>
      </div>
    case 'projects':
      return <div className="project-explorer">
        <div className="app-toolbar"><span>Location</span><code>{content.projects.path}</code></div>
        <div className="explorer-head">{content.projects.columns.map((label) => <span key={label}>{label}</span>)}</div>
        {content.projects.entries.length ? <div className="project-entries">{content.projects.entries.map((project, index) => <article key={index}><h1>{project.url ? <a href={project.url} target="_blank" rel="noreferrer">{project.name}</a> : project.name}</h1><p>{project.type} · {project.status}</p><p>{project.summary}</p></article>)}</div> : <div className="empty-section"><img src={`${import.meta.env.BASE_URL}icons/win95/directory_open_cabinet-0.png`} alt="" /><h1>{content.projects.heading}</h1>{content.projects.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>}
      </div>
    case 'resume':
      return <WordDocument />
    case 'experience': return <ExperienceMail />
    case 'doom': return <DoomGame />
    case 'personal':
      return <div className="media-view">
        <div className="media-display"><img src={`${import.meta.env.BASE_URL}icons/win95/${section.icon}`} alt="" /><div><p>{content.personal.kicker}</p><h1>{content.personal.heading}</h1></div></div>
        <div className="personal-categories">{content.personal.categories.map((category, index) => (
          <fieldset key={index}>
            <legend>{category.title}</legend>
            <p>{category.text}</p>
            {category.link && <p><a href={category.link.url} target="_blank" rel="noreferrer">{category.link.title}</a></p>}
          </fieldset>
        ))}</div>
      </div>
  }
}
