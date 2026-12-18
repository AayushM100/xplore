import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CategoryPills } from '../components/CategoryPills'
import { SearchBar } from '../components/SearchBar'
import { TermCard } from '../components/TermCard'
import { useSearch } from '../hooks/useSearch'
import { useTrendingTerms } from '../hooks/useTrendingTerms'
import { TERMS } from '../data/terms'
import type { Category } from '../types/term'

/** Deterministic day-of-year index so the pick stays stable all day. */
function termOfTheDayIndex(): number {
  const now = new Date()
  const startOfYear = new Date(now.getFullYear(), 0, 0)
  const dayOfYear = Math.floor((now.getTime() - startOfYear.getTime()) / 86_400_000)
  return dayOfYear % TERMS.length
}

export function HomePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | 'All'>('All')

  const results = useSearch(query.trim())
  const trendingSlugs = useTrendingTerms()

  const visibleTerms = results.filter(
    term => category === 'All' || term.category === category
  )

  const trendingTerms = trendingSlugs
    .map(slug => TERMS.find(term => term.slug === slug))
    .filter((term): term is NonNullable<typeof term> => term !== undefined)

  const spotlight = TERMS[termOfTheDayIndex()]

  return (
    <>
      <section className="container">
        <div className="hero slab">
          <h1>Decode tech. Explore further.</h1>
          <p className="hero-subtitle">
            Every cryptic acronym turned into plain English, with a beginner
            explanation, a crisp definition, and the best places to read more.
          </p>
          <SearchBar query={query} onQueryChange={setQuery} />
        </div>
      </section>

      {spotlight && (
        <section className="container home-section">
          <div className="term-of-day note note--orange">
            <span className="tape-strip" aria-hidden="true" />
            <span className="term-of-day-label">Term of the day</span>
            <Link to={`/term/${spotlight.slug}`} className="term-of-day-link">
              <span className="term-card-name">{spotlight.term}</span>
              <span className="term-card-full-form">{spotlight.fullForm}</span>
            </Link>
            <span className="term-card-eli5">{spotlight.eli5}</span>
          </div>
        </section>
      )}

      <section className="container home-section">
        <div className="trending-box">
          <div className="trending-header">
            <span className="trending-title">Trending now</span>
            <span className="trending-live-badge">live</span>
            <span className="trending-source">via Hacker News</span>
          </div>
          {trendingTerms.length > 0 ? (
            <div className="trending-strip">
              {trendingTerms.map((term, index) => (
                <Link
                  key={term.slug}
                  to={`/term/${term.slug}`}
                  className="trending-chip"
                >
                  <span className="trending-chip-rank">#{index + 1}</span>
                  <span className="trending-chip-term">{term.term}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="trending-note">Nothing trending right now.</p>
          )}
        </div>
      </section>

      <section className="container home-section">
        <div className="hub-banner slab">
          <div className="hub-banner-text">
            <h2>AI hub</h2>
            <p>
              Models think. Agents act. Browse the directory of models, agents,
              and workflow tools in plain English.
            </p>
          </div>
          <Link to="/ai-hub" className="btn btn--primary">Explore the AI hub</Link>
        </div>
      </section>

      <section className="container home-section">
        <h2>Terms</h2>
        <CategoryPills selected={category} onSelect={setCategory} />

        {visibleTerms.length > 0 ? (
          <div className="term-grid">
            {visibleTerms.map(term => (
              <TermCard key={term.slug} term={term} />
            ))}
          </div>
        ) : (
          <div className="slab empty-state">
            <p>
              No terms match &ldquo;{query.trim()}&rdquo;. Check the spelling
              or browse by category.
            </p>
          </div>
        )}
      </section>
    </>
  )
}