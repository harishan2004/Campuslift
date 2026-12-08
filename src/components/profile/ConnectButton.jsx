import { Badge, Button } from '../shared'
import useDemo from '../../state/useDemo'

// Connect / Pending / Connected, driven by shared demo state.
export default function ConnectButton({ id, name }) {
  const { connections, toggleConnect, notify } = useDemo()
  const status = connections[id]
  const first = name.split(' ')[0]

  if (status === 'connected') {
    return (
      <Badge tone="green" icon="check" aria-label={`Connected with ${name}`}>
        Connected
      </Badge>
    )
  }

  if (status === 'pending') {
    return (
      <Button
        size="sm"
        variant="ghost"
        icon="clock"
        aria-label={`Withdraw connection request to ${name}`}
        onClick={() => {
          toggleConnect(id)
          notify('Request withdrawn (demo)')
        }}
      >
        Pending
      </Button>
    )
  }

  return (
    <Button
      size="sm"
      variant="secondary"
      icon="plus"
      aria-label={`Connect with ${name}`}
      onClick={() => {
        toggleConnect(id)
        notify(`Connection request sent to ${first} (demo)`)
      }}
    >
      Connect
    </Button>
  )
}
