import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink as ExternalLinkIcon, BookOpen } from 'lucide-react'
import { AI_CATALOG } from '../data/aiCatalog'
import type { AIKind, AILicense, AISurfaceTag } from '../types/aiHub'
import { TERMS } from '../data/terms'

type KindTab = 'All' | 'Agents & Workflows' | 'Models'

const KIND_TABS: KindTab[] = ['All', 'Agents & Workflows', 'Models']

const KIND_MATCHER: Record<KindTab, (kind: AIKind) => boolean> = {
  All: () => true,
  'Agents & Workflows': kind => kind !== 'model',
  Models: kind => kind === 'model',
}

const SURFACE_FILTERS: AISurfaceTag[] = ['Browser', 'Self-Hosted', 'CLI', 'API', 'Cloud']
const LICENSE_FILTERS: AILicense[] = ['Open Source', 'Open Weights', 'Proprietary']

/** KIND_TONES per DESIGN.md section 5: note color follows AIKind. */
const KIND_TONES: Record<AIKind, string> = {
  model: 'note--blue',
  agent: 'note--green',
  workflow: 'note--orange',
}

function ToggleChip({
  label,
  active,
  onToggle,
}: {
  label: string
  active: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      className={`pill filter-chip${active ? ' pill--selected filter-chip--active' : ''}`}
      aria-pressed={active}
      onClick={onToggle}
    >
      {label}
    </button>
  )
}

export function AIHubPage() {
  const [kindTab, setKindTab] = useState<KindTab>('All')
  const [license, setLicense] = useState<AILicense | 'All'>('All')
  const [surface, setSurface] = useState<AISurfaceTag | 'All'>('All')

  const toggleLicense = (next: AILicense) =>
    setLicense(current => (current === next ? 'All' : next))
  const toggleSurface = (next: AISurfaceTag) =>
    setSurface(current => (current === next ? 'All' : next))

  const visibleItems = AI_CATALOG.filter(item => {
    if (!KIND_MATCHER[kindTab](item.kind)) return false
    if (license !== 'All' && item.license !== license) return false
    if (surface !== 'All' && !item.surfaceTags.includes(surface)) return false
    return true
  })

  const relatedTermsFor = (slugs: string[]) =>
    slugs
      .map(slug => TERMS.find(term => term.slug === slug))
      .filter((term): term is NonNullable<typeof term> => term !== undefined)

  return (
    <>
      <section className="container">
        <div className="hero slab">
          <h1>Models think. Agents act.</h1>
          <p className="hero-subtitle">
            Models answer; agents and workflows go further and do things for you.
            This directory covers both, in plain English, with links to try each one.
          </p>
        </div>
      </section>

      <section className="container home-section">
        <div className="hub-tabs" role="tablist" aria-label="Filter by kind">
          {KIND_TABS.map(tab => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={kindTab === tab}
              className={`pill hub-tab${kindTab === tab ? ' pill--selected hub-tab--active' : ''}`}
              onClick={() => setKindTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="hub-filters">
          <div className="hub-filter-row" aria-label="Filter by license">
            {LICENSE_FILTERS.map(option => (
              <ToggleChip
                key={option}
                label={option}
                active={license === option}
                onToggle={() => toggleLicense(option)}
              />
            ))}
          </div>
          <div className="hub-filter-row" aria-label="Filter by surface">
            {SURFACE_FILTERS.map(option => (
              <ToggleChip
                key={option}
                label={option}
                active={surface === option}
                onToggle={() => toggleSurface(option)}
              />
            ))}
          </div>
        </div>

        {visibleItems.length > 0 ? (
          <div className="hub-grid">
            {visibleItems.map(item => (
              <article key={item.slug} className={`hub-card note ${KIND_TONES[item.kind]}`}>
                <div className="hub-card-head">
                  <h2 className="hub-card-name">{item.name}</h2>
                  <span className="hub-card-license">{item.license}</span>
                </div>
                <p className="hub-card-creator">{item.creator}</p>
                <p className="hub-card-oneliner">{item.oneLiner}</p>
                <p className="hub-card-eli5">{item.eli5}</p>
                <p className="hub-card-bestfor">
                  <span className="hub-card-bestfor-label">Best for</span>
                  {item.bestFor}
                </p>
                <div className="hub-card-tags">
                  {item.surfaceTags.map(tag => (
                    <span key={tag} className="category-chip">{tag}</span>
                  ))}
                </div>
                {relatedTermsFor(item.relatedTermSlugs).length > 0 && (
                  <div className="hub-card-related">
                    {relatedTermsFor(item.relatedTermSlugs).map(term => (
                      <Link key={term.slug} to={`/term/${term.slug}`} className="hub-related-pill">
                        {term.term}
                      </Link>
                    ))}
                  </div>
                )}
                <div className="hub-card-actions">
                  <a
                    href={item.officialUrl}
                    className="btn btn--primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit official site
                    <ExternalLinkIcon size={16} aria-hidden="true" />
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                  {item.githubOrDocsUrl && (
                    <a
                      href={item.githubOrDocsUrl}
                      className="btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BookOpen size={16} aria-hidden="true" />
                      Docs &amp; code
                      <span className="visually-hidden">(opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="slab empty-state">
            <p>No tools match these filters. Clear a chip or switch tabs to see more.</p>
          </div>
        )}
      </section>
    </>
  )
}