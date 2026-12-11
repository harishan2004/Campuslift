// Loading placeholder. Decorative, so hidden from assistive tech.
export default function Skeleton({ width = '100%', height = 14, radius, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`cl-skeleton ${className}`.trim()}
      style={{ width, height, borderRadius: radius }}
    />
  )
}

export function CardSkeleton({ lines = 3 }) {
  return (
    <div className="cl-card cl-skeleton-card" aria-busy="true" aria-label="Loading">
      <Skeleton width="40%" height={18} />
      <div className="cl-skeleton-stack">
        {Array.from({ length: lines }, (_, i) => (
          <Skeleton key={i} width={i === lines - 1 ? '65%' : '100%'} />
        ))}
      </div>
    </div>
  )
}
