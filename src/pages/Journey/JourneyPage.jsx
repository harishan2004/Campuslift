import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card, CardHeader, DemoNote, EmptyState, ProgressBar, SectionHeader, StatTile, Stepper } from '../../components/shared'
import { PageHeader } from '../../components/browse/Browse'
import { DEMO_MISSIONS } from '../../data/missions'
import { PROFILE_ACHIEVEMENTS, PROFILE_PROJECTS } from '../../data/demoData'
import useDemo from '../../state/useDemo'
import { useDemoParticipations } from '../Missions/demoStore'
import { readLearning } from './journeyData'
import './Journey.css'

const STEPS = [
  { label: 'Discover a mission' }, { label: 'Find teammates' }, { label: 'Build a project' },
  { label: 'Showcase progress' }, { label: 'Find opportunities' },
]

export default function JourneyPage() {
  const { profile, connectionTotal } = useDemo()
  const joins = useDemoParticipations()
  const [learning] = useState(readLearning)

  const missionRows = DEMO_MISSIONS.filter((m) => joins[m.id] && joins[m.id].status !== 'withdrawn')
  const submitted = missionRows.filter((m) => joins[m.id].status === 'submitted').length
  // Steps advance only from things the app can actually see: joining and submitting missions.
  const current = submitted > 0 ? 3 : missionRows.length > 0 ? 2 : 0
  const started = learning.paths.filter((p) => p.done > 0)

  return (
    <div className="cl-mod">
      <PageHeader
        eyebrow="My Journey"
        title="Proof of progress"
        subtitle="What you have actually built, learned and achieved, in one place."
        stats={[
          { value: PROFILE_PROJECTS.length, label: 'Projects' },
          { value: learning.lessons, label: 'Lessons done' },
          { value: missionRows.length, label: 'Missions joined' },
        ]}
      />
      <DemoNote>
        Projects and achievements below are sample data you added yourself in this demo. Nothing here is verified, and CampusLift
        does not issue certificates. Anything shown as verified is clearly labelled.
      </DemoNote>
      <div className="cl-journey__bar">
        <Button to="/journey/portfolio" icon="user" size="sm">Preview public portfolio</Button>
        <Button to="/profile" variant="secondary" size="sm" icon="edit">Edit profile</Button>
      </div>

      <Card>
        <CardHeader title="Where you are on the path" />
        <Stepper label="Your journey" current={current} steps={STEPS} horizontal />
      </Card>

      <div className="cl-journey__grid">
        <div className="cl-journey__col">
          <section aria-labelledby="j-projects">
            <SectionHeader title="Projects" subtitle="What you built" actionLabel="Edit on profile" to="/profile" />
            <ul className="cl-journey__cards">
              {PROFILE_PROJECTS.map((p) => (
                <li key={p.id} className="cl-journey__card">
                  <Badge tone="green">{p.status}</Badge>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <ul className="cl-listing__tags">{p.stack.map((k) => <li key={k}>{k}</li>)}</ul>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="j-missions">
            <SectionHeader title="Mission activity" subtitle="Challenges you took on" actionLabel="Browse missions" to="/missions" />
            {missionRows.length === 0 ? (
              <EmptyState icon="target" title="No missions yet" text="Join a mission and your work will show up here." action={<Button to="/missions" size="sm">Explore missions</Button>} />
            ) : (
              <ul className="cl-journey__list">
                {missionRows.map((m) => (
                  <li key={m.id}><Link to={`/missions/${m.id}`}><strong>{m.title}</strong></Link>
                    <Badge tone={joins[m.id].status === 'submitted' ? 'green' : 'blue'}>{joins[m.id].status === 'submitted' ? 'Submitted' : 'In progress'}</Badge>
                    <Badge tone="amber">Sample mission</Badge></li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="j-ach">
            <SectionHeader title="Achievements" subtitle="Self-reported" />
            <ul className="cl-journey__cards">
              {PROFILE_ACHIEVEMENTS.map((a) => (
                <li key={a.id} className="cl-journey__card">
                  <Badge tone="blue">{a.badge}</Badge>
                  <h3>{a.title}</h3>
                  <p>{a.when}</p>
                  <Badge tone="neutral">Not verified</Badge>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="cl-journey__col" aria-label="Skills and milestones">
          <Card>
            <CardHeader title="Skills" />
            <ul className="cl-listing__tags">{profile.skills.map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="cl-cc__muted" style={{ margin: 'var(--cl-space-3) 0 0' }}>Skills you list yourself. Add or remove them on your profile.</p>
          </Card>
          <Card>
            <CardHeader title="Learning progress" action={<Link to="/skills">Skill Builder</Link>} />
            {started.length === 0 ? (
              <p className="cl-cc__muted" style={{ margin: 0 }}>Complete a lesson in Skill Builder and it will appear here.</p>
            ) : (
              <div style={{ display: 'grid', gap: 'var(--cl-space-3)' }}>
                {started.map((p) => <ProgressBar key={p.id} label={p.title} value={p.percent} tone="green" />)}
              </div>
            )}
          </Card>
          <Card>
            <CardHeader title="Collaboration" />
            <div className="cl-journey__stats">
              <StatTile icon="users" value={connectionTotal} label="Connections" tone="green" />
              <StatTile icon="award" value={submitted} label="Submissions" tone="sky" />
            </div>
            <p className="cl-cc__muted" style={{ margin: 'var(--cl-space-3) 0 0' }}>Teammates from missions will be listed here once TeamUp launches.</p>
          </Card>
        </aside>
      </div>
    </div>
  )
}
