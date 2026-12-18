import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export function AIHubPage() {
  return (
    <div className="page ai-hub-page">
      <Navbar />
      <main className="container">
        <div className="slab stub-panel">
          <h1>AI Hub</h1>
          <p>Explore AI models, browser agents, autonomous agents, and workflow tools with filters for type, license, and surface.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}