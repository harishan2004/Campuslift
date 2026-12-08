// CampusLift icon set. Hand-drawn 24x24 stroke icons, no dependencies.
// Usage: <Icon name="heart" size={20} />

import PATHS from './iconPaths'
export default function Icon({ name, size = 20, strokeWidth = 1.8, className = '', title, ...rest }) {
  const d = PATHS[name]
  if (!d) return null

  // Decorative by default; pass `title` to expose the icon to screen readers.
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true }

  return (
    <svg
      className={`cl-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'more' ? 3 : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
      {...rest}
    >
      <path d={d} />
    </svg>
  )
}
