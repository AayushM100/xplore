import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import { Search, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { to: '/', label: 'terms' },
  { to: '/ai-hub', label: 'ai hub' },
  { to: '/flashcards', label: 'flashcards' },
  { to: '/trivia', label: 'trivia' },
  { to: '/lists', label: 'lists' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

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
          <button type="button" className="btn-search" aria-label="Open search (Cmd+K)">
            <Search size={18} />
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
