import Button from './Button'

// Heading row for a page section, with an optional "see all" link or action.
export default function SectionHeader({ title, subtitle, actionLabel, to, onAction, as: Tag = 'h2' }) {
  return (
    <div className="cl-sechead">
      <div>
        <Tag className="cl-sechead__title">{title}</Tag>
        {subtitle && <p className="cl-sechead__sub">{subtitle}</p>}
      </div>
      {actionLabel && (
        <Button variant="ghost" size="sm" to={to} onClick={onAction} iconRight="arrowRight">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
