import Icon from './Icon'

// Ordered journey steps: DISCOVER -> TEAM -> BUILD -> SHOWCASE -> GROW.
// steps: [{ key, label, hint? }]; `current` is the index of the active step.
export default function Stepper({ steps, current = 0, label = 'Progress', horizontal = false }) {
  return (
    <ol className={`cl-stepper ${horizontal ? 'cl-stepper--row' : ''}`.trim()} aria-label={label}>
      {steps.map((step, index) => {
        const state = index < current ? 'done' : index === current ? 'current' : 'todo'
        return (
          <li
            key={step.key || step.label}
            className={`cl-stepper__item is-${state}`}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span className="cl-stepper__dot" aria-hidden="true">
              {state === 'done' ? <Icon name="check" size={14} /> : index + 1}
            </span>
            <span className="cl-stepper__text">
              <span className="cl-stepper__label">{step.label}</span>
              {step.hint && <span className="cl-stepper__hint">{step.hint}</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
