import { forwardRef } from 'react'
import Icon from './Icon'

// Round icon-only button. `label` is required: it is the accessible name.
// Use `pressed` for toggles (like, save) and `badge` for unread counts.
const IconButton = forwardRef(function IconButton(
  { icon, label, pressed, badge, size = 20, className = '', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={`cl-icon-btn ${className}`.trim()}
      aria-label={label}
      aria-pressed={pressed}
      {...rest}
    >
      <Icon name={icon} size={size} />
      {badge > 0 && (
        <span className="cl-icon-btn__badge" aria-hidden="true">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  )
})

export default IconButton
