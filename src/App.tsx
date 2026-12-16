import './App.css'

function App() {
  return (
    <main className="library">
      <header>
        <h1>My Library</h1>
        <p>A collection of experiences, projects, and interests.</p>
      </header>
      <section className="bookshelf" aria-label="Personal library">
        <div className="shelf">
          <button className="book" type="button">About Me</button>
        </div>
      </section>
    </main>
  )
}

export default App
