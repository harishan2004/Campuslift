import { Link } from 'react-router-dom'

// CampusLift mark: a rising arrow inside a rounded square, plus the wordmark.
export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`cl-logo ${light ? 'cl-logo--light' : ''}`.trim()} aria-label="CampusLift home">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <defs>
          <linearGradient id="cl-logo-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0071e3" />
            <stop offset="1" stopColor="#0071e3" />
          </linearGradient>
        </defs>
        <rect width="34" height="34" rx="10" fill="url(#cl-logo-grad)" />
        <path d="M10 21l7-8 7 8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 26h14" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span className="cl-logo__word">
        Campus<span>Lift</span>
      </span>
    </Link>
  )
}
