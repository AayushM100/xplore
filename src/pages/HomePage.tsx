import { useState } from 'react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { CategoryPills } from '../components/CategoryPills'
import { TermCard } from '../components/TermCard'
import { TERMS } from '../data/terms'
import type { Category } from '../types/term'

export function HomePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | 'All'>('All')

  const normalizedQuery = query.trim().toLowerCase()

  const visibleTerms = TERMS.filter(term => {
    const matchesCategory = category === 'All' || term.category === category
    if (!matchesCategory) return false
    if (!normalizedQuery) return true
    return (
      term.term.toLowerCase().includes(normalizedQuery) ||
      term.fullForm.toLowerCase().includes(normalizedQuery) ||
      term.eli5.toLowerCase().includes(normalizedQuery)
    )
  })

  return (
    <div className="page">
      <Navbar />
      <main>
        <section className="container">
          <div className="hero slab">
            <h1>Decode tech. Explore further.</h1>
            <p className="hero-subtitle">
              Every cryptic acronym turned into plain English, with a beginner
              explanation, a crisp definition, and the best places to read more.
            </p>
            <div className="filter-row">
              <input
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Search a term, like API or Docker"
                aria-label="Filter terms by name"
              />
            </div>
          </div>
        </section>

        <section className="container">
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
      </main>
      <Footer />
    </div>
  )
}