import { Button, Icon } from '../shared'

// Page title band shared by the module pages: eyebrow, title, subtitle and stat tiles.
export function PageHeader({ eyebrow, title, subtitle, stats = [] }) {
  return (
    <header className="cl-phead">
      <div className="cl-phead__text">
        {eyebrow && <p className="cl-phead__eyebrow">{eyebrow}</p>}
        <h1 className="cl-phead__title">{title}</h1>
        {subtitle && <p className="cl-phead__sub">{subtitle}</p>}
      </div>
      {stats.length > 0 && (
        <dl className="cl-phead__stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd>{stat.value}</dd>
              <dt>{stat.label}</dt>
            </div>
          ))}
        </dl>
      )}
    </header>
  )
}

// Filters on the left (stacked above the results on phones), results on the right.
export function BrowseLayout({ filters, children }) {
  return (
    <div className="cl-browse">
      <aside className="cl-browse__filters" aria-label="Filters">{filters}</aside>
      <div className="cl-browse__main">{children}</div>
    </div>
  )
}

// A titled radio list, e.g. Category. Options are strings or { value, count }.
export function FilterGroup({ title, name, options, value, onChange }) {
  return (
    <fieldset className="cl-filtergroup">
      <legend>{title}</legend>
      <div className="cl-filtergroup__list">
      {options.map((option) => {
        const item = typeof option === 'string' ? { value: option } : option
        return (
          <label key={item.value} className={value === item.value ? 'is-on' : ''}>
            <input type="radio" name={name} checked={value === item.value} onChange={() => onChange(item.value)} />
            <span>{item.value}</span>
            {item.count !== undefined && <small>{item.count}</small>}
          </label>
        )
      })}
      </div>
    </fieldset>
  )
}

export function ResultsBar({ count, noun = 'results', onReset }) {
  return (
    <div className="cl-resultsbar">
      <p role="status"><strong>{count}</strong> {noun}</p>
      <Button variant="ghost" size="sm" onClick={onReset}>Reset filters</Button>
    </div>
  )
}

// One result row: icon tile, text block, optional save toggle and actions.
export function ListingCard({ icon, theme = 'ocean', badge, title, subtitle, description, meta = [], tags = [], extra, save, actions }) {
  return (
    <li className="cl-listing">
      <span className={`cl-listing__icon cl-media--${theme}`} aria-hidden="true"><Icon name={icon} size={24} /></span>
      <div className="cl-listing__body">
        <div className="cl-listing__head">
          <div>
            {badge}
            <h3 className="cl-listing__title">{title}</h3>
            <p className="cl-listing__sub">{subtitle}</p>
          </div>
          {save}
        </div>
        {description && <p className="cl-listing__desc">{description}</p>}
        {meta.length > 0 && (
          <ul className="cl-listing__meta">
            {meta.map((m) => <li key={m.text}><Icon name={m.icon} size={15} />{m.text}</li>)}
          </ul>
        )}
        {tags.length > 0 && <ul className="cl-listing__tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>}
        {extra}
        {actions && <div className="cl-listing__actions">{actions}</div>}
      </div>
    </li>
  )
}
