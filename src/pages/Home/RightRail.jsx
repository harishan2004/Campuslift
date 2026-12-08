import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Button, Card, CardHeader, Chip, ChipRow, DemoNote, IconButton } from '../../components/shared'
import PersonRow from '../../components/profile/PersonRow'
import CommunityRow from '../../components/community/CommunityRow'
import OpportunityRow from '../../components/opportunity/OpportunityRow'
import useDemo from '../../state/useDemo'
import { COMMUNITIES, EVENTS, OPPORTUNITIES, POPULAR_SKILLS, SPOTLIGHT, formatEventDate, getStudent } from '../../data/demoData'

const SUGGESTED = ['s3', 's4', 's5']
const TRENDING_COMMUNITIES = [...COMMUNITIES].sort((a, b) => b.members - a.members).slice(0, 3)

function EventRow({ event }) {
  const { notify } = useDemo()
  const [remind, setRemind] = useState(false)
  const date = formatEventDate(event.inDays)

  return (
    <div className="cl-person">
      <span className="cl-datechip" aria-hidden="true">
        <b>{date.day}</b>
        <small>{date.month}</small>
      </span>
      <div className="cl-person__body">
        <span className="cl-person__name">{event.title}</span>
        <span className="cl-person__headline">{date.long} · {event.place}</span>
      </div>
      <IconButton
        icon="bell"
        label={remind ? `Remove reminder for ${event.title}` : `Remind me about ${event.title}`}
        pressed={remind}
        onClick={() => {
          setRemind((value) => !value)
          notify(remind ? 'Reminder removed (demo)' : 'Reminder set (demo)')
        }}
      />
    </div>
  )
}

// Discovery cards in the right sidebar (desktop only).
export default function RightRail({ activeSkill, onSkill }) {
  const spotlight = getStudent(SPOTLIGHT.studentId)

  return (
    <>
      <Card>
        <CardHeader title="People you may know" />
        <div className="cl-rail-list">
          {SUGGESTED.map((id) => (
            <PersonRow key={id} id={id} />
          ))}
        </div>
        <Link to="/network" className="cl-rail-more">See more suggestions</Link>
      </Card>

      <Card>
        <CardHeader title="Trending communities" />
        <div className="cl-rail-list">
          {TRENDING_COMMUNITIES.map((community) => (
            <CommunityRow key={community.id} community={community} />
          ))}
        </div>
        <Link to="/circles" className="cl-rail-more">Explore Campus Circles</Link>
      </Card>

      <Card>
        <CardHeader title="Recommended opportunities" />
        <div className="cl-rail-list">
          {OPPORTUNITIES.slice(0, 3).map((item) => (
            <OpportunityRow key={item.id} item={item} />
          ))}
        </div>
        <Link to="/opportunities" className="cl-rail-more">View all opportunities</Link>
      </Card>

      <Card>
        <CardHeader title="Upcoming campus events" />
        <div className="cl-rail-list">
          {EVENTS.slice(0, 3).map((event) => (
            <EventRow key={event.id} event={event} />
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader title="Student Spotlight" />
        <div className="cl-spotlight">
          <Avatar name={spotlight.name} size={56} />
          <div>
            <strong>{spotlight.name}</strong>
            <span>{spotlight.course} · {spotlight.university}</span>
          </div>
        </div>
        <p className="cl-spotlight__blurb">{SPOTLIGHT.blurb}</p>
        <Button to="/profile" variant="secondary" size="sm" block>View profile</Button>
      </Card>

      <Card>
        <CardHeader title="Popular skills" />
        <ChipRow label="Filter the feed by skill">
          {POPULAR_SKILLS.map((skill) => (
            <Chip key={skill} pressed={activeSkill === skill} onClick={() => onSkill(activeSkill === skill ? null : skill)}>
              {skill}
            </Chip>
          ))}
        </ChipRow>
      </Card>

      <DemoNote>
        Everything on this page is fictional sample content. Interactions are not saved or sent to anyone.
      </DemoNote>
    </>
  )
}
