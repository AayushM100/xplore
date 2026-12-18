import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export function TermDetailPage() {
  return (
    <div className="page term-detail-page">
      <Navbar />
      <main className="container">
        <div className="slab stub-panel">
          <h1>Term Detail Page</h1>
          <p>This page will display a full term breakdown with ELI5/Dev toggle, widget slot, links, and related terms.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}