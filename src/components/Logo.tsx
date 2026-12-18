import { Link } from 'react-router-dom'

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="xplore home">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-icon"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          fill="var(--note-yellow)"
          stroke="var(--note-ink)"
          strokeWidth="3"
        />
        <circle cx="14" cy="18" r="6" stroke="var(--note-ink)" strokeWidth="3" />
        <circle cx="26" cy="18" r="6" stroke="var(--note-ink)" strokeWidth="3" />
        <line
          x1="18"
          y1="18"
          x2="22"
          y2="18"
          stroke="var(--note-ink)"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <line
          x1="10"
          y1="24"
          x2="10"
          y2="30"
          stroke="var(--note-ink)"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <line
          x1="30"
          y1="24"
          x2="30"
          y2="30"
          stroke="var(--note-ink)"
          strokeWidth="3"
          strokeLinecap="square"
        />
      </svg>
      <span className="logo-text">xplore</span>
    </Link>
  )
}