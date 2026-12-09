import { Link } from 'react-router-dom'
import { Avatar, Button, Card, DemoBadge, ProgressBar } from '../shared'
import { PERSONA, profileCompletion } from '../../data/demoData'
import useDemo from '../../state/useDemo'
import { getDisplayName } from '../navigation/navItems'

// Student summary card (left sidebar on desktop, compact strip on phones).
export default function ProfileCard({ user, compact = false }) {
  const name = getDisplayName(user) || PERSONA.name
  const { profile, connectionTotal } = useDemo()

  return (
    <Card flush className={`cl-profilecard ${compact ? 'is-compact' : ''}`.trim()}>
      <div className="cl-profilecard__cover" aria-hidden="true" />
      <div className="cl-profilecard__body">
        <Avatar name={name} size={compact ? 52 : 68} className="cl-profilecard__avatar" />
        <div className="cl-profilecard__id">
          <Link to="/profile" className="cl-profilecard__name">{name}</Link>
          <p className="cl-profilecard__headline">{profile.headline}</p>
          {!compact && (
            <p className="cl-profilecard__school">
              {PERSONA.course}
              <br />
              {PERSONA.university} · {PERSONA.year}
            </p>
          )}
        </div>
        {!compact && <ProgressBar label="Profile strength" value={profileCompletion(profile)} />}
        <div className="cl-profilecard__foot">
          <Link to="/network" className="cl-profilecard__stat">
            <strong>{connectionTotal}</strong> connections
          </Link>
          <DemoBadge>Demo profile</DemoBadge>
        </div>
        {!compact && (
          <Button to="/profile" variant="secondary" size="sm" block>
            View profile
          </Button>
        )}
      </div>
    </Card>
  )
}
