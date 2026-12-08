import { Button, Card, DemoBadge, EmptyState } from '../../components/shared'

// Placeholder for screens that arrive in a later phase, so every navigation link
// already goes somewhere sensible.
export default function ComingSoon({ title, phase, icon = 'sparkle', description }) {
  return (
    <div style={{ display: 'grid', gap: 'var(--cl-space-4)', maxWidth: 720, margin: '0 auto' }}>
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--cl-space-3)', flexWrap: 'wrap' }}>
          <h1 style={{ margin: 0, fontSize: 'var(--cl-text-2xl)', letterSpacing: '-0.02em' }}>{title}</h1>
          <DemoBadge>{`Coming in Phase ${phase}`}</DemoBadge>
        </div>
      </Card>
      <EmptyState
        icon={icon}
        title={`${title} is being built`}
        text={description}
        action={<Button to="/" variant="secondary" size="sm">Back to Home</Button>}
      />
    </div>
  )
}
