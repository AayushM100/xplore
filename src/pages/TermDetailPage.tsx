import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { ExternalLinkCard } from '../components/ExternalLinkCard'
import { TERMS } from '../data/terms'
import { getStickyTone } from '../utils/stickyTone'

export function TermDetailPage() {
  const { slug } = useParams()
  const term = TERMS.find(entry => entry.slug === slug)

  if (!term) {
    return (
      <div className="page term-not-found">
        <Navbar />
        <main className="container">
          <div className="note note--pink term-not-found-note">
            <p className="term-not-found-title">Term not found</p>
            <p>That term doesn&rsquo;t exist. Pick a term from the grid or head back home.</p>
          </div>
          <div className="term-not-found-actions">
            <Link to="/" className="btn btn--primary">Go home</Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const relatedTerms = term.relatedSlugs
    .map(relatedSlug => TERMS.find(entry => entry.slug === relatedSlug))
    .filter((entry): entry is NonNullable<typeof entry> => entry !== undefined)

  return (
    <div className="page">
      <Navbar />
      <main className="container">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          all terms
        </Link>

        <div className={`term-header note note--${getStickyTone(term.category)}`}>
          <span className="category-chip">{term.category}</span>
          <h1 className="term-header-name">{term.term}</h1>
          <p className="term-header-full-form">{term.fullForm}</p>
        </div>

        <section className="term-body slab">
          <h2>Explained simply</h2>
          <div className="eli5-callout">
            <p>{term.eli5}</p>
          </div>

          <h2>Technical definition</h2>
          <p className="term-definition">{term.technicalDefinition}</p>

          <h2>Real-world analogy</h2>
          <blockquote className="term-analogy">{term.realWorldAnalogy}</blockquote>
        </section>

        <section className="term-links">
          <h2>Go deeper</h2>
          <div className="link-grid">
            {term.officialSites.map(link => (
              <ExternalLinkCard key={link.url} link={link} />
            ))}
          </div>
        </section>

        {relatedTerms.length > 0 && (
          <section className="term-related">
            <h2>Related terms</h2>
            <div className="related-pills">
              {relatedTerms.map(related => (
                <Link
                  key={related.slug}
                  to={`/term/${related.slug}`}
                  className="pill related-pill"
                >
                  {related.term}
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}