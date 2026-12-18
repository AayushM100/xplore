import { Link } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export function NotFoundPage() {
  return (
    <div className="page not-found-page">
      <Navbar />
      <main className="container">
        <div className="note note--pink not-found-note">
          <p className="not-found-code">404</p>
          <p>That page doesn't exist. Try a search or pick a term.</p>
        </div>
        <div className="not-found-actions">
          <Link to="/" className="btn btn--primary">Go home</Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}