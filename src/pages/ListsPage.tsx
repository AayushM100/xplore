import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export function ListsPage() {
  return (
    <div className="page lists-page">
      <Navbar />
      <main className="container">
        <div className="slab stub-panel">
          <h1>Lists</h1>
          <p>Create, manage, and browse custom term collections saved in your browser.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}