import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, CardHeader, Icon } from '../../components/shared'
import { PageHeader } from '../../components/browse/Browse'
import { MODULES } from './modules'
import '../Modules/Modules.css'
import './Dashboard.css'

function MiniCalendar() {
  const [now] = useState(() => new Date())
  const year = now.getFullYear()
  const month = now.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7
  const cells = Array.from({ length: cellCount }, (_, index) => {
    const day = index - firstWeekday + 1
    return day >= 1 && day <= daysInMonth ? day : null
  })
  const monthLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return (
    <Card aria-label="Calendar">
      <CardHeader title="Your calendar" as="h2" action={<span className="cl-muted">{monthLabel}</span>} />
      <div className="cl-cal" role="grid" aria-label={monthLabel}>
        <div className="cl-cal__week" aria-hidden="true">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => <span key={index}>{day}</span>)}
        </div>
        <div className="cl-cal__days">
          {cells.map((day, index) => (
            <span key={index} className={day === now.getDate() ? 'is-today' : ''} aria-current={day === now.getDate() ? 'date' : undefined}>
              {day}
            </span>
          ))}
        </div>
      </div>
      <p className="cl-muted">Plan your learning and career goals.</p>
    </Card>
  )
}

const NEXT_STEPS = [
  { icon: 'book', title: 'Build practical skills', text: 'Explore learning paths and develop new abilities.', to: '/skills' },
  { icon: 'briefcase', title: 'Discover opportunities', text: 'Find internships, jobs and real-world projects.', to: '/opportunities' },
  { icon: 'compass', title: 'Prepare for your career', text: 'Get guidance for your future career journey.', to: '/career' },
]

export default function DashboardPage({ user }) {
  const studentName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Student'

  return (
    <div className="cl-mod">
      <PageHeader
        eyebrow="Your journey starts here"
        title={`Welcome back, ${studentName}!`}
        subtitle="Continue learning, discover opportunities and take the next step towards your career."
      />

      <div className="cl-split">
        <div className="cl-stack">
          <section aria-labelledby="hub-h">
            <h2 id="hub-h" className="cl-section-title">Your student hub</h2>
            <ul className="cl-hubgrid">
              {MODULES.map((module) => (
                <li key={module.path}>
                  <Link to={module.path} className="cl-hubcard">
                    <span className={`cl-hubcard__icon cl-media--${module.theme}`} aria-hidden="true"><Icon name={module.icon} size={24} /></span>
                    <span className="cl-hubcard__body">
                      <strong>{module.name}</strong>
                      <small>{module.description}</small>
                    </span>
                    <span className="cl-hubcard__go">{module.action}<Icon name="chevron-right" size={16} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <Card>
            <CardHeader title="Your learning journey" as="h2" />
            <ul className="cl-itemlist">
              {NEXT_STEPS.map((step) => (
                <li key={step.to} className="cl-item">
                  <span className="cl-item__icon cl-media--sky" aria-hidden="true"><Icon name={step.icon} size={20} /></span>
                  <div className="cl-item__body"><strong>{step.title}</strong><p>{step.text}</p></div>
                  <Button to={step.to} size="sm" variant="secondary">Explore</Button>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <aside className="cl-split__side" aria-label="Your week">
          <Card>
            <CardHeader title="Your campus" as="h2" />
            <p className="cl-muted">Jump back into the social side of CampusLift.</p>
            <div className="cl-quickgrid">
              <Button to="/" variant="secondary" icon="home" size="sm">Feed</Button>
              <Button to="/network" variant="secondary" icon="users" size="sm">Network</Button>
              <Button to="/circles" variant="secondary" icon="circles" size="sm">Circles</Button>
              <Button to="/rides" variant="secondary" icon="car" size="sm">Rides</Button>
            </div>
          </Card>
          <MiniCalendar />
          <Card>
            <CardHeader title="Upcoming activities" as="h2" />
            <p className="cl-muted">Suggested activities. No deadlines have been scheduled yet.</p>
            <ul className="cl-checklist is-plain">
              <li><Icon name="check" size={16} /><span>Explore a new skill</span></li>
              <li><Icon name="check" size={16} /><span>Find an opportunity</span></li>
              <li><Icon name="check" size={16} /><span>Connect with a mentor</span></li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  )
}
