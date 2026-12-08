import Icon from './Icon'

// Friendly "nothing here" panel. Every filtered list should use one.
export default function EmptyState({ icon = 'search', title, text, action }) {
  return (
    <div className="cl-empty">
      <span className="cl-empty__icon">
        <Icon name={icon} size={24} />
      </span>
      <h3 className="cl-empty__title">{title}</h3>
      {text && <p className="cl-empty__text">{text}</p>}
      {action}
    </div>
  )
}
