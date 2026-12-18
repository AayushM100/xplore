import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export function HomePage() {
  return (
    <div className="page">
      <Navbar />
      <main>
        <section className="container">
          <div className="hero slab">
            <h1>Tech words, explained like a human.</h1>
            <p className="hero-subtitle">
              Decode cryptic acronyms, browse the AI hub, study with flashcards,
              read daily tech lore, and curate your own term lists.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}