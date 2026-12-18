import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export function TriviaPage() {
  return (
    <div className="page trivia-page">
      <Navbar />
      <main className="container">
        <div className="slab stub-panel">
          <h1>Trivia Time</h1>
          <p>Daily tech lore stories with 2-3 dynamic picks at top + curated archive with tag filters.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}