import { useId } from 'react'
import Icon from './Icon'

// Labelled form control. Renders an <input> by default, or a <textarea>/<select>.
export function Field({ label, as: Control = 'input', hint, className = '', children, ...rest }) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined

  return (
    <div className="cl-field">
      <label className="cl-field__label" htmlFor={id}>
        {label}
      </label>
      <Control
        id={id}
        className={`cl-input ${className}`.trim()}
        aria-describedby={hintId}
        {...rest}
      >
        {children}
      </Control>
      {hint && (
        <p id={hintId} style={{ margin: 0, fontSize: 'var(--cl-text-xs)', color: 'var(--cl-text-muted)' }}>
          {hint}
        </p>
      )}
    </div>
  )
}

// Pill-shaped search box with an icon. `label` is the accessible name.
export function SearchInput({ label = 'Search', value, onChange, placeholder = 'Search', ...rest }) {
  return (
    <div className="cl-search" role="search">
      <Icon name="search" size={18} />
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        {...rest}
      />
    </div>
  )
}
