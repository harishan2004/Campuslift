import { Button, EmptyState } from '../../components/shared'

export default function NotFound() {
  return (
    <div className="cl-mod" style={{ maxWidth: 560, margin: "48px auto" }}>
      <EmptyState
        icon="compass"
        title="Page not found"
        text="The page you are looking for does not exist or may have moved."
        action={<Button to="/" size="sm">Return to Home</Button>}
      />
    </div>
  )
}
