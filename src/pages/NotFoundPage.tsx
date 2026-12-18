import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="container not-found-content">
      <div className="note note--pink not-found-note">
        <p className="not-found-code">404</p>
        <p>That page doesn&rsquo;t exist. Try a search or pick a term.</p>
      </div>
      <div className="not-found-actions">
        <Link to="/" className="btn btn--primary">Go home</Link>
      </div>
    </section>
  )
}