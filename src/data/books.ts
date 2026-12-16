export type Book = {
  id: string
  title: string
  subtitle: string
  paragraphs: string[]
}

export const aboutBook: Book = {
  id: 'about-me',
  title: 'About Me',
  subtitle: 'The first chapter',
  paragraphs: [
    'Welcome to my library. This is a growing collection of my experiences, engineering projects, and interests.',
    'This chapter is a placeholder. My personal introduction will go here as I build the site.',
  ],
}
