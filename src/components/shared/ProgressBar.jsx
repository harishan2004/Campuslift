// Progress bar. `value` is 0-100.
export default function ProgressBar({ value, label, showValue = true, tone = 'blue' }) {
  const safe = Math.max(0, Math.min(100, Math.round(value)))

  return (
    <div className={`cl-progress ${tone === 'green' ? 'cl-progress--green' : ''}`.trim()}>
      {(label || showValue) && (
        <div className="cl-progress__meta">
          <span>{label}</span>
          {showValue && <span>{safe}%</span>}
        </div>
      )}
      <div
        className="cl-progress__track"
        role="progressbar"
        aria-label={label || 'Progress'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safe}
      >
        <div className="cl-progress__bar" style={{ width: `${safe}%` }} />
      </div>
    </div>
  )
}
