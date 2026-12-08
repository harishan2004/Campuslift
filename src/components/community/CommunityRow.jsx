import { Icon } from '../shared'
import JoinButton from './JoinButton'
import { formatCount } from '../../data/demoData'

export default function CommunityRow({ community }) {
  return (
    <div className="cl-person">
      <span className={`cl-tile cl-media--${community.theme}`} aria-hidden="true">
        <Icon name={community.icon} size={22} />
      </span>
      <div className="cl-person__body">
        <span className="cl-person__name">{community.name}</span>
        <span className="cl-person__headline">
          {formatCount(community.members)} members · {community.category}
        </span>
        <JoinButton id={community.id} name={community.name} />
      </div>
    </div>
  )
}
