import { Button } from '../shared'
import useDemo from '../../state/useDemo'

export default function JoinButton({ id, name }) {
  const { joined, toggleJoin, notify } = useDemo()
  const isJoined = Boolean(joined[id])

  return (
    <Button
      size="sm"
      variant={isJoined ? 'success' : 'secondary'}
      icon={isJoined ? 'check' : 'plus'}
      aria-pressed={isJoined}
      aria-label={`${isJoined ? 'Leave' : 'Join'} ${name}`}
      onClick={() => {
        toggleJoin(id)
        notify(isJoined ? `Left ${name} (demo)` : `Joined ${name} (demo)`)
      }}
    >
      {isJoined ? 'Joined' : 'Join'}
    </Button>
  )
}
