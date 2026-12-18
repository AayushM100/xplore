import { Link } from "react-router-dom"
import type { TermEntry } from "../types/term"
import { getStickyTone, getTilt } from "../utils/stickyTone"

export function TermCard({ term }: { term: TermEntry }) {
  const tone = getStickyTone(term.category)
  const tilt = getTilt(term.slug)

  return (
    <Link
      to={`/term/${term.slug}`}
      className={`term-card note note--${tone}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <span className="term-card-name">{term.term}</span>
      <span className="term-card-full-form">{term.fullForm}</span>
      <span className="term-card-eli5">{term.eli5}</span>
      <span className="category-chip">{term.category}</span>
    </Link>
  )
}