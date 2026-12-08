import { Link } from 'react-router-dom'
import Icon from './Icon'

// <Button variant="primary" size="md" icon="plus">Label</Button>
// Pass `to` for an in-app link, `href` for an external link.
export default function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  icon,
  iconRight,
  to,
  href,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'cl-btn',
    `cl-btn--${variant}`,
    size !== 'md' ? `cl-btn--${size}` : '',
    block ? 'cl-btn--block' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const iconSize = size === 'sm' ? 16 : 18

  const content = (
    <>
      {icon && <Icon name={icon} size={iconSize} />}
      {children}
      {iconRight && <Icon name={iconRight} size={iconSize} />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
