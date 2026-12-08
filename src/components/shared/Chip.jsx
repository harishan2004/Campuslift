import Icon from './Icon'

// Toggle chip for filters. Always give it `pressed`.
export default function Chip({ pressed = false, icon, className = '', children, ...rest }) {
  return (
    <button
      type="button"
      className={`cl-chip ${className}`.trim()}
      aria-pressed={pressed}
      {...rest}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  )
}

// Horizontal, scrollable row of chips (wraps on desktop).
export function ChipRow({ label, children }) {
  return (
    <div
      role="group"
      aria-label={label}
      style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--cl-space-2)' }}
    >
      {children}
    </div>
  )
}
