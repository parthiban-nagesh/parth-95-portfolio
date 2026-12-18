import { content } from './content'

export type SectionId = 'about' | 'projects' | 'education' | 'experience' | 'personal' | 'resume'
export type WindowId = SectionId | 'computer' | 'welcome'
export type PortfolioSection = { id: SectionId; title: string; appTitle: string; icon: string; description: string }

// Edit labels and icons in content.ts. IDs are stable application identifiers.
export const sections: PortfolioSection[] = [
  { id: 'about', ...content.sections.about },
  { id: 'projects', ...content.sections.projects },
  { id: 'education', ...content.sections.education },
  { id: 'experience', ...content.sections.experience },
  { id: 'personal', ...content.sections.personal },
  { id: 'resume', ...content.sections.resume },
]
