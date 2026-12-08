import Icon from './Icon'

export function Badge({ tone = 'neutral', icon, className = '', children, ...rest }) {
  const toneClass = tone === 'neutral' ? '' : `cl-badge--${tone}`
  return (
    <span className={`cl-badge ${toneClass} ${className}`.trim()} {...rest}>
      {icon && <Icon name={icon} size={13} />}
      {children}
    </span>
  )
}

// Marks sample content so nothing is mistaken for a real person, listing or event.
export function DemoBadge({ children = 'Demo' }) {
  return (
    <Badge tone="amber" title="Sample content for demonstration">
      {children}
    </Badge>
  )
}

// Visual demo of a verification mark. Not a real verification.
export function VerifiedMark({ size = 16 }) {
  return (
    <span
      style={{ display: 'inline-flex', color: 'var(--cl-blue)' }}
      title="Verified (demo only, not a real verification)"
    >
      <Icon name="verified" size={size} title="Verified, demo only" />
    </span>
  )
}

export function Tag({ children }) {
  return <span className="cl-tag">{children}</span>
}

// Notice shown above pages that use sample data.
export function DemoNote({ children }) {
  return (
    <p className="cl-demo-note" role="note">
      <Icon name="info" size={16} />
      <span>{children}</span>
    </p>
  )
}
