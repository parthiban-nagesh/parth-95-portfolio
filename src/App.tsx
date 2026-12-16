import { useRef, useState } from 'react'
import { aboutBook } from './data/books'
import './App.css'

function App() {
  const [isBookOpen, setIsBookOpen] = useState(false)
  const bookButtonRef = useRef<HTMLButtonElement>(null)

  function closeBook() {
    setIsBookOpen(false)
    bookButtonRef.current?.focus()
  }

  return (
    <main className="library">
      <header>
        <h1>My Library</h1>
        <p>A collection of experiences, projects, and interests.</p>
      </header>
      <section className="bookshelf" aria-label="Personal library">
        <div className="shelf">
          <button
            ref={bookButtonRef}
            className="book"
            type="button"
            aria-expanded={isBookOpen}
            aria-controls="book-reader"
            onClick={() => setIsBookOpen(!isBookOpen)}
          >
            {aboutBook.title}
          </button>
        </div>
      </section>
      <section
        id="book-reader"
        className="reader"
        aria-labelledby="book-title"
        hidden={!isBookOpen}
      >
        <p className="reader-subtitle">{aboutBook.subtitle}</p>
        <h2 id="book-title">{aboutBook.title}</h2>
        {aboutBook.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <button className="close-book" type="button" onClick={closeBook}>
          Close book
        </button>
      </section>
    </main>
  )
}

export default App
