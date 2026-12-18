import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export function FlashcardsPage() {
  return (
    <div className="page flashcards-page">
      <Navbar />
      <main className="container">
        <div className="slab stub-panel">
          <h1>Flashcards</h1>
          <p>Interactive study deck powered by the glossary terms. 3D flip, category filter, shuffle, and mastery tracking.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}