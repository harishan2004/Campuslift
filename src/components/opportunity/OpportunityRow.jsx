import { Badge, Icon, IconButton } from '../shared'
import useDemo from '../../state/useDemo'

// Sample opportunity summary with a save toggle. Always labelled as a sample listing.
export default function OpportunityRow({ item }) {
  const { savedOpps, toggleOpportunity, notify } = useDemo()
  const isSaved = Boolean(savedOpps[item.id])

  return (
    <div className="cl-person">
      <span className="cl-tile cl-media--sky" aria-hidden="true">
        <Icon name="briefcase" size={20} />
      </span>
      <div className="cl-person__body">
        <span className="cl-person__name">{item.title}</span>
        <span className="cl-person__headline">
          {item.org} · {item.location}
        </span>
        <span className="cl-row-tags">
          <Badge tone="blue">{item.type}</Badge>
          <Badge tone="amber">{item.note}</Badge>
        </span>
      </div>
      <IconButton
        icon="bookmark"
        label={isSaved ? `Unsave ${item.title}` : `Save ${item.title}`}
        pressed={isSaved}
        onClick={() => {
          toggleOpportunity(item.id)
          notify(isSaved ? 'Removed from saved (demo)' : 'Saved to your opportunities (demo)')
        }}
      />
    </div>
  )
}
