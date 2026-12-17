// EDIT YOUR WEBSITE TEXT HERE. See TEXT_EDITING.md for examples.
// Keep quotation marks, commas and property names; change the text inside them.
export type ProjectEntry = { name: string; summary: string; type: string; status: string; url?: string }
export type EducationEntry = { school: string; qualification: string; dates: string; details: string[] }
export type ExperienceMessage = { id: string; folder: 'inbox' | 'archive'; from: string; subject: string; date: string; body: string[] }

export const content = {
  site: { title: 'Parth 95', name: 'Parthiban Nagesh' },
  desktop: {
    computer: { title: 'My Computer', icon: 'computer-0.png' },
    welcome: { title: 'Welcome.txt', icon: 'notepad_1-0.png' },
    computerIntro: "Explore Parthiban's desktop", sectionCountLabel: 'sections',
    start: 'Start', programs: 'Programs', startDescription: 'Personal website',
  },
  // Labels, window titles, icons and status bars for each section.
  sections: {
    about: { title: 'About Me', appTitle: 'About Me - Address Book', icon: 'address_book_card.png', description: 'Meet Me :)' },
    projects: { title: 'Projects', appTitle: 'Projects - Explorer', icon: 'executable_gear-0.png', description: 'Engineering and coding projects.' },
    education: { title: 'Education', appTitle: 'Education.doc - Word', icon: 'wordpad_128-0.png', description: 'Education and coursework.' },
    experience: { title: 'Experience', appTitle: 'Experience - Microsoft Mail', icon: 'mailbox_world-0.png', description: 'Professional experience.' },
    personal: { title: 'Personal', appTitle: 'Personal - Media Collection', icon: 'mplayer_10-0.png', description: 'Music, favorites, and life outside work.' },
  },
  about: {
    toolbar: 'Personal address card', kicker: 'ABOUT ME', greeting: 'Senior Electrical Engineering Student at Texas A&M University',
    heading: 'Introduction', paragraphs: ['I am a college student with an interest in cybersecurity, networking, and hardware development', 'Feel free to reach out to me via email', ' - parthibannagesh@gmail.com'],
  },
  projects: {
    path: 'C:\\Portfolio\\Projects', columns: ['Name', 'Type', 'Status'],
    heading: 'Projects', paragraphs: ['Project write-ups are coming soon.', 'Engineering, code, and things built along the way.'],
    entries: [] as ProjectEntry[],
  },
  education: {
    documentName: 'Education.doc', heading: 'Education', paragraphs: ['Education and coursework details are coming soon.'],
    entries: [] as EducationEntry[],
  },
  experience: {
    folders: { inbox: 'Inbox', archive: 'Archive' }, columns: ['From', 'Subject', 'Date'],
    emptyFolder: 'This folder is empty.', noSelection: 'Choose an entry to read.',
    // Replace this placeholder with your real roles. Each message is one entry.
    messages: [{
      id: 'coming-soon', folder: 'inbox', from: 'Parth 95', subject: 'Experience coming soon', date: '',
      body: ['Professional experience entries will be added here.', 'Each message will describe a role, the work involved, and what I learned.'],
    }] as ExperienceMessage[],
  },
  personal: {
    kicker: 'Hobbies and Interests', heading: 'Beyond the resume',
    categories: [{ title: 'Music', text: 'I love music with all my core. Especially live music. Anything from sitting at a bar listening to Jazz or headbangin at a Metal concert. I will add more specific artists and albums to this section, but right now my favorite song is Return Trip by Electric Wizard. I also love to play guitar, and hope to create some original pieces soon...' }, 
      { title: 'Reading', text: 'I love to read when I can. My goal is 20 books a year, so in 50 years I can say I read a 1000 books, but it really ends up being closer to 10-15. But I love all different types of fiction, with my current reads being Mother Nights by Kurt Vonnegut, and Foundation by Isaac Asimov. Would love any recs though. I also hosted a book club for a year and a half, and if youd like to check out some of the books we read, head over here -> https://docs.google.com/document/d/1-yqFxgbYr-vaQ9wHi7q9Bpek76bltpc2CkiAL-tBBf4/edit?tab=t.0' }],
  },
  welcome: {
    windowTitle: 'Welcome.txt - Notepad', helpText: 'About Parthiban Nagesh',
    text: 

`Welcome to my desktop!

Feel free to click around and explore the different apps.

This website will continue to be updated with more content, so check back soon for new sections and projects.

Thanks for visiting!

PS. You can edit this text 

PSS. You can reset the text with File -> Restore welcome text`,
  },
}
