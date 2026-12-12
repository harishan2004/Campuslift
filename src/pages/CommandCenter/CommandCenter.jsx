import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Avatar, Badge, Button, Card, CardHeader, DemoBadge, DemoNote, Icon, ProgressBar, SectionHeader, StatTile, Stepper,
} from '../../components/shared'
import useDemo from '../../state/useDemo'
import { useDemoParticipations } from '../Missions/demoStore'
import { useMissionList } from '../Missions/useMissions'
import { isPast } from '../Missions/missionUtils'
import { getDisplayName } from '../../components/navigation/navItems'
import {
  COMMUNITIES, EVENTS, OPPORTUNITIES, PERSONA, POSTS, RIDES, STUDENTS,
  formatEventDate, formatRideDay, getStudent, profileChecklist, profileCompletion,
} from '../../data/demoData'
import './CommandCenter.css'

const ACTIONS = [
  { to: '/missions', icon: 'target', title: 'Explore Missions', text: 'Real challenges to build and prove your skills.', tone: 'blue' },
  { to: '/discover', icon: 'users', title: 'Find Teammates', text: 'Meet students with the skills your project needs.', tone: 'green' },
  { to: '/opportunities', icon: 'briefcase', title: 'Discover Opportunities', text: 'Internships, scholarships and programmes.', tone: 'violet' },
  { to: '/profile', icon: 'award', title: 'Track My Progress', text: 'Your journey, projects and achievements.', tone: 'amber' },
]

const JOURNEY = [
  { label: 'Discover a mission' }, { label: 'Find teammates' }, { label: 'Build a project' },
  { label: 'Showcase progress' }, { label: 'Find opportunities' },
]

function greeting(hour) {
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function CommandCenter({ user }) {
  const { profile, connections, joined, connectionTotal } = useDemo()
  const demoJoins = useDemoParticipations()
  const { missions, demo: demoMissions } = useMissionList()
  const [hour] = useState(() => new Date().getHours())

  const firstName = (getDisplayName(user) || PERSONA.name).split(' ')[0]
  const completion = profileCompletion(profile)
  const nextStep = profileChecklist(profile).find((item) => !item.done && !/not available/.test(item.label))
  const joinedMissions = Object.values(demoJoins).filter((p) => p.status !== 'withdrawn').length
  const submitted = Object.values(demoJoins).filter((p) => p.status === 'submitted').length
  const current = submitted > 0 ? 3 : joinedMissions > 0 ? 2 : 0

  const recommended = missions.filter((m) => m.status === 'open' && !isPast(m.deadline)).slice(0, 3)
  const teammates = STUDENTS.filter((s) => connections[s.id] !== 'connected').slice(0, 3)
  const projects = POSTS.filter((p) => p.kind === 'project').slice(0, 3)
  const nextRide = RIDES[0]
  const myCommunities = COMMUNITIES.filter((c) => joined[c.id])

  return (
    <div className="cl-cc">
      <section className="cl-cc__hero" aria-labelledby="cc-hello">
        <div className="cl-cc__hero-main">
          <p className="cl-cc__eyebrow">{PERSONA.university} · {PERSONA.course}</p>
          <h1 id="cc-hello">{greeting(hour)}, {firstName}.</h1>
          <p className="cl-cc__lead">Pick one thing to move forward today.</p>
          <Stepper label="Your journey" current={current} steps={JOURNEY} horizontal />
        </div>
        <div className="cl-cc__hero-side">
          <ProgressBar label="Profile completion" value={completion} tone="green" />
          {nextStep ? (
            <p className="cl-cc__next"><Icon name="sparkle" size={16} /> Next: {nextStep.label}</p>
          ) : (
            <p className="cl-cc__next"><Icon name="check" size={16} /> Your profile is in great shape.</p>
          )}
          <Button to="/profile" variant="secondary" size="sm">Open my profile</Button>
        </div>
      </section>

      <section aria-labelledby="cc-actions">
        <h2 id="cc-actions" className="cl-cc__ask">What would you like to achieve today?</h2>
        <ul className="cl-cc__actions">
          {ACTIONS.map((a) => (
            <li key={a.to}>
              <Link to={a.to} className={`cl-cc__action cl-cc__action--${a.tone}`}>
                <span className="cl-cc__action-icon"><Icon name={a.icon} size={22} /></span>
                <strong>{a.title}</strong>
                <span>{a.text}</span>
                <Icon name="arrowRight" size={18} className="cl-cc__action-go" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="cl-cc__grid">
        <div className="cl-cc__col">
          <section aria-labelledby="cc-missions">
            <SectionHeader title="Recommended missions" subtitle={demoMissions ? 'Sample missions for demonstration' : 'Open now'} actionLabel="All missions" to="/missions" />
            <ul className="cl-cc__cards">
              {recommended.map((m) => (
                <li key={m.id}>
                  <Link to={`/missions/${m.id}`} className="cl-cc__mission">
                    <span className="cl-cc__mission-top"><Badge tone="blue">{m.category}</Badge>{m.demo && <DemoBadge>Sample</DemoBadge>}</span>
                    <strong>{m.title}</strong>
                    <span className="cl-cc__muted">{m.org} · {m.difficulty}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cc-team">
            <SectionHeader title="Suggested teammates" subtitle="Sample students" actionLabel="Find more" to="/discover" />
            <ul className="cl-cc__people">
              {teammates.map((s) => (
                <li key={s.id} className="cl-cc__person">
                  <Avatar name={s.name} size={44} />
                  <div>
                    <Link to={`/profile/${s.id}`}><strong>{s.name}</strong></Link>
                    <p className="cl-cc__muted">{s.course} · {s.university}</p>
                    <ul className="cl-listing__tags">{s.skills.slice(0, 3).map((k) => <li key={k}>{k}</li>)}</ul>
                  </div>
                  <Button to={`/profile/${s.id}`} variant="secondary" size="sm">View</Button>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cc-radar">
            <SectionHeader title="Opportunity Radar" subtitle="Sample listings, not live opportunities" actionLabel="Open radar" to="/opportunities" />
            <ul className="cl-cc__list">
              {OPPORTUNITIES.slice(0, 4).map((o) => (
                <li key={o.id}>
                  <Link to="/opportunities" className="cl-cc__row">
                    <span className="cl-cc__row-icon"><Icon name="briefcase" size={18} /></span>
                    <span><strong>{o.title}</strong><span className="cl-cc__muted"> {o.org} · {o.location}</span></span>
                    <Badge tone="sky">{o.type}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cc-projects">
            <SectionHeader title="Trending student projects" subtitle="Sample projects" actionLabel="Campus feed" to="/feed" />
            <ul className="cl-cc__cards">
              {projects.map((p) => (
                <li key={p.id}>
                  <Link to="/feed" className="cl-cc__mission">
                    <Badge tone="green">{p.project.status}</Badge>
                    <strong>{p.project.title}</strong>
                    <span className="cl-cc__muted">{p.project.summary}</span>
                    <span className="cl-cc__muted">by {getStudent(p.authorId)?.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="cl-cc__col" aria-label="Your campus">
          <Card>
            <CardHeader title="Your progress" />
            <div className="cl-cc__stats">
              <StatTile icon="target" value={joinedMissions} label="Missions joined" />
              <StatTile icon="users" value={connectionTotal} label="Connections" tone="green" />
              <StatTile icon="award" value={submitted} label="Submissions" tone="sky" />
            </div>
            <DemoNote>Progress shown here is sample data for this session.</DemoNote>
          </Card>

          <Card>
            <CardHeader title="Campus events" />
            <ul className="cl-cc__events">
              {EVENTS.slice(0, 3).map((e) => {
                const d = formatEventDate(e.inDays)
                return (
                  <li key={e.id}>
                    <span className="cl-cc__date"><b>{d.day}</b>{d.month}</span>
                    <span><strong>{e.title}</strong><span className="cl-cc__muted"> {e.place}</span></span>
                  </li>
                )
              })}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Your communities" action={<Link to="/circles">Explore</Link>} />
            {myCommunities.length === 0 ? <p className="cl-cc__muted">Join a community to see it here.</p> : (
              <ul className="cl-cc__list">
                {myCommunities.map((c) => <li key={c.id}><Link to="/circles" className="cl-cc__row"><span className="cl-cc__row-icon"><Icon name={c.icon} size={18} /></span><strong>{c.name}</strong></Link></li>)}
              </ul>
            )}
          </Card>

          <Card>
            <CardHeader title="Campus mobility" action={<Link to="/rides">All rides</Link>} />
            <p className="cl-cc__ride"><Icon name="route" size={18} /> {nextRide.from} to {nextRide.to}</p>
            <p className="cl-cc__muted">{formatRideDay(nextRide.inDays)} · {nextRide.time} · {nextRide.seats} seats (sample ride)</p>
            <DemoNote>Demonstration only. No real bookings, payments or tracking.</DemoNote>
          </Card>
        </aside>
      </div>
    </div>
  )
}
