// Basic surface. `as` lets a card be an <article>, <section>, etc.
export default function Card({
  as: Tag = 'section',
  flush = false,
  interactive = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'cl-card',
    flush ? 'cl-card--flush' : '',
    interactive ? 'cl-card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}

export function CardHeader({ title, action, as: Heading = 'h3' }) {
  return (
    <div className="cl-card__header">
      <Heading className="cl-card__title">{title}</Heading>
      {action}
    </div>
  )
}
