import { Link } from 'react-router-dom'

function LogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="logo-mark"
      aria-hidden
    >
      <path
        d="M14 4v20M4 14h20M6.5 6.5l15 15M21.5 6.5l-15 15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="5" stroke="currentColor" strokeWidth="2" fill="var(--card-bg)" />
      <circle cx="14" cy="14" r="2" fill="currentColor" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link to="/" className="logo">
      <LogoMark />
      <span className="logo-word">TripMate</span>
    </Link>
  )
}
