import { getInitials } from './avatarUtils'

// Initials avatar. No photos of real people are used anywhere in the demo UI.
// The colour is chosen from the name, so the same student always looks the same.

const PALETTES = [
  { bg: '#dde6fa', fg: '#2f55c9' }, // blue
  { bg: '#e6f6f0', fg: '#0f8a63' }, // green
  { bg: '#eaf5fd', fg: '#1f6fa8' }, // sky
  { bg: '#fff1d6', fg: '#8a5a00' }, // amber
  { bg: '#efe7fb', fg: '#6a3fb5' }, // violet
  { bg: '#fde7ee', fg: '#b03a5b' }, // rose
]

function hash(text) {
  let h = 0
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) >>> 0
  return h
}

export default function Avatar({ name, size = 44, square = false, online = false, className = '' }) {
  const palette = PALETTES[hash(name || '') % PALETTES.length]

  return (
    <span
      className={`cl-avatar ${square ? 'cl-avatar--square' : ''} ${className}`.trim()}
      style={{ '--size': `${size}px`, '--avatar-bg': palette.bg, '--avatar-fg': palette.fg }}
      role="img"
      aria-label={name || 'Student'}
    >
      <span aria-hidden="true">{getInitials(name)}</span>
      {online && <span className="cl-avatar__status" title="Online (demo)" />}
    </span>
  )
}
