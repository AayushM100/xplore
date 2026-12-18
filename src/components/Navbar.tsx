import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Search, Shuffle, Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import { TERMS } from '../data/terms'

const NAV_LINKS = [
  { to: '/', label: 'terms' },
  { to: '/ai-hub', label: 'ai hub' },
  { to: '/flashcards', label: 'flashcards' },
  { to: '/trivia', label: 'trivia' },
  { to: '/lists', label: 'lists' },
]

interface NavbarProps {
  onOpenSearch: () => void
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const openRandomTerm = () => {
    const slug = TERMS[Math.floor(Math.random() * TERMS.length)]?.slug
    if (slug) navigate(`/term/${slug}`)
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container nav-container">
        <Logo />

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav-links"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div
          id="primary-nav-links"
          className={`nav-links${menuOpen ? ' nav-links--open' : ''}`}
        >
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link--active' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn--pink btn-random"
            onClick={openRandomTerm}
          >
            <Shuffle size={16} aria-hidden="true" />
            <span className="btn-random-label">Random term</span>
          </button>
          <button
            type="button"
            className="btn-search"
            aria-label="Open search (Cmd+K)"
            onClick={onOpenSearch}
          >
            <Search size={18} aria-hidden="true" />
            <span className="nav-shortcut" aria-hidden="true">
              <kbd>⌘</kbd>
              <kbd>K</kbd>
            </span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}