import { getInitials } from './avatarUtils'

// Initials avatar. No photos of real people are used anywhere in the demo UI.
// The colour is chosen from the name, so the same student always looks the same.

const PALETTES = [
  { bg: '#e5f0fc', fg: '#0058b0' }, // blue
  { bg: '#e6f6f0', fg: '#1f7a4d' }, // green
  { bg: '#eef5fd', fg: '#0058b0' }, // sky
  { bg: '#fff1d6', fg: '#8a5a00' }, // amber
  { bg: '#f2f7fd', fg: '#0058b0' }, // violet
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
