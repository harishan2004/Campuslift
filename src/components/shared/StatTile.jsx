import Icon from './Icon'

// A single metric: big value, small label, optional icon.
export default function StatTile({ icon, value, label, tone = 'blue' }) {
  return (
    <div className={`cl-stat cl-stat--${tone}`}>
      {icon && (
        <span className="cl-stat__icon">
          <Icon name={icon} size={18} />
        </span>
      )}
      <span className="cl-stat__value">{value}</span>
      <span className="cl-stat__label">{label}</span>
    </div>
  )
}
