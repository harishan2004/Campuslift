import { Link } from 'react-router-dom'
import { Avatar, Card, CardHeader, Icon } from '../shared'
import ConnectButton from '../profile/ConnectButton'
import JoinButton from '../community/JoinButton'
import { COMMUNITIES, formatCount, getStudent } from '../../data/demoData'

// Horizontal card scrollers. They appear inside the feed on phones and tablets,
// where the right sidebar is not shown.

const PEOPLE = ['s3', 's4', 's5', 's8', 's9']
const CIRCLES = COMMUNITIES.slice(0, 5)

export function PeopleScroller() {
  return (
    <Card className="cl-narrow-only cl-strip-card" aria-label="People you may know">
      <CardHeader title="People you may know" action={<Link to="/network" className="cl-linkbtn">See more</Link>} />
      <ul className="cl-strip">
        {PEOPLE.map((id) => {
          const student = getStudent(id)
          return (
            <li key={id} className="cl-strip__person">
              <Avatar name={student.name} size={56} />
              <strong>{student.name}</strong>
              <span>{student.headline}</span>
              <ConnectButton id={id} name={student.name} />
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

export function CommunitiesScroller() {
  return (
    <Card className="cl-narrow-only cl-strip-card" aria-label="Trending communities">
      <CardHeader title="Trending communities" action={<Link to="/circles" className="cl-linkbtn">Explore</Link>} />
      <ul className="cl-strip">
        {CIRCLES.map((community) => (
          <li key={community.id} className="cl-strip__community">
            <span className={`cl-strip__banner cl-media--${community.theme}`} aria-hidden="true">
              <Icon name={community.icon} size={26} />
            </span>
            <strong>{community.name}</strong>
            <span>{formatCount(community.members)} members</span>
            <JoinButton id={community.id} name={community.name} />
          </li>
        ))}
      </ul>
    </Card>
  )
}
