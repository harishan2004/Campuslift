import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Button, Card, CardHeader, DemoNote, EmptyState, SearchInput, Tabs, TabPanel, VerifiedMark } from '../../components/shared'
import ConnectButton from '../../components/profile/ConnectButton'
import useDemo from '../../state/useDemo'
import { STUDENTS, UNIVERSITIES } from '../../data/demoData'
import '../Social/Social.css'

function StudentCard({ student, shared, children }) {
  return (
    <li className="cl-pcard">
      <Avatar name={student.name} size={64} />
      <Link to={`/profile/${student.id}`} className="cl-pcard__name">
        {student.name}
        {student.verified && <VerifiedMark size={14} />}
      </Link>
      <p className="cl-pcard__headline">{student.headline}</p>
      <p className="cl-pcard__meta">{student.university}</p>
      {shared > 0 && <p className="cl-pcard__meta">{shared} shared skill{shared > 1 ? 's' : ''} with you</p>}
      <div className="cl-pcard__action">{children}</div>
    </li>
  )
}

export default function NetworkPage() {
  const { connections, incoming, profile, respondRequest, notify, connectionTotal } = useDemo()
  const [tab, setTab] = useState('suggestions')
  const [query, setQuery] = useState('')
  const [school, setSchool] = useState('all')

  const mine = useMemo(() => new Set(profile.skills.map((skill) => skill.toLowerCase())), [profile.skills])
  const shared = (student) => student.skills.filter((skill) => mine.has(skill.toLowerCase())).length

  const matches = (student) => {
    const text = `${student.name} ${student.headline} ${student.course} ${student.skills.join(' ')}`.toLowerCase()
    return text.includes(query.trim().toLowerCase()) && (school === 'all' || student.university === school)
  }

  const suggestions = STUDENTS.filter((s) => connections[s.id] !== 'connected' && !incoming[s.id] && matches(s))
    .sort((a, b) => shared(b) - shared(a))
  const invites = STUDENTS.filter((s) => incoming[s.id])
  const connected = STUDENTS.filter((s) => connections[s.id] === 'connected' && matches(s))
  const sent = STUDENTS.filter((s) => connections[s.id] === 'pending')

  const tabs = [
    { id: 'suggestions', label: 'Suggestions' },
    { id: 'invitations', label: 'Invitations', count: invites.length },
    { id: 'connections', label: 'Connections', count: connected.length },
    { id: 'sent', label: 'Sent', count: sent.length },
  ]
  const filtersVisible = tab === 'suggestions' || tab === 'connections'

  return (
    <div className="cl-page">
      <div className="cl-page__head">
        <div>
          <h1 className="cl-page__title">My Network</h1>
          <p className="cl-page__sub">Grow your circle with students who share your interests.</p>
        </div>
      </div>
      <DemoNote>All students shown are fictional samples. Requests and connections reset when you refresh.</DemoNote>

      <div className="cl-split">
        <div className="cl-stack">
          <Card>
            <Tabs id="net" label="Network sections" tabs={tabs} value={tab} onChange={setTab} />
            {filtersVisible && (
              <div className="cl-toolbar">
                <SearchInput label="Search students" placeholder="Search by name, skill or course" value={query} onChange={setQuery} />
                <label className="cl-select">
                  <span className="cl-visually-hidden">University</span>
                  <select className="cl-input" value={school} onChange={(e) => setSchool(e.target.value)} aria-label="Filter by university">
                    <option value="all">All universities</option>
                    {UNIVERSITIES.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </label>
              </div>
            )}

            <TabPanel tabsId="net" id="suggestions" value={tab}>
              {suggestions.length === 0 ? (
                <EmptyState icon="users" title="No students match" text="Try a different name, skill or university." action={<Button size="sm" variant="secondary" onClick={() => { setQuery(''); setSchool('all') }}>Clear filters</Button>} />
              ) : (
                <ul className="cl-pgrid">
                  {suggestions.map((s) => (
                    <StudentCard key={s.id} student={s} shared={shared(s)}><ConnectButton id={s.id} name={s.name} /></StudentCard>
                  ))}
                </ul>
              )}
            </TabPanel>

            <TabPanel tabsId="net" id="invitations" value={tab}>
              {invites.length === 0 ? (
                <EmptyState icon="users" title="No pending invitations" text="When someone wants to connect, you will see it here." />
              ) : (
                <ul className="cl-invites">
                  {invites.map((s) => (
                    <li key={s.id} className="cl-invite">
                      <Avatar name={s.name} size={52} />
                      <div className="cl-invite__body">
                        <Link to={`/profile/${s.id}`} className="cl-pcard__name">{s.name}</Link>
                        <p className="cl-pcard__headline">{s.headline}</p>
                        <p className="cl-pcard__meta">{s.university}</p>
                      </div>
                      <div className="cl-invite__actions">
                        <Button size="sm" aria-label={`Accept ${s.name}`} onClick={() => { respondRequest(s.id, true); notify(`You are now connected with ${s.name.split(' ')[0]} (demo)`) }}>Accept</Button>
                        <Button size="sm" variant="ghost" aria-label={`Ignore ${s.name}`} onClick={() => { respondRequest(s.id, false); notify('Invitation ignored (demo)') }}>Ignore</Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </TabPanel>

            <TabPanel tabsId="net" id="connections" value={tab}>
              {connected.length === 0 ? (
                <EmptyState icon="users" title="No connections found" text="Try clearing your search." />
              ) : (
                <ul className="cl-pgrid">
                  {connected.map((s) => <StudentCard key={s.id} student={s} shared={shared(s)}><ConnectButton id={s.id} name={s.name} /></StudentCard>)}
                </ul>
              )}
            </TabPanel>

            <TabPanel tabsId="net" id="sent" value={tab}>
              {sent.length === 0 ? (
                <EmptyState icon="clock" title="No sent requests" text="Requests you send will wait here until accepted." />
              ) : (
                <ul className="cl-pgrid">
                  {sent.map((s) => <StudentCard key={s.id} student={s} shared={shared(s)}><ConnectButton id={s.id} name={s.name} /></StudentCard>)}
                </ul>
              )}
            </TabPanel>
          </Card>
        </div>

        <aside className="cl-split__side" aria-label="Network summary">
          <Card>
            <CardHeader title="Your network" as="h2" />
            <dl className="cl-stats">
              <div><dt>Connections</dt><dd>{connectionTotal}</dd></div>
              <div><dt>Invitations</dt><dd>{invites.length}</dd></div>
              <div><dt>Sent</dt><dd>{sent.length}</dd></div>
            </dl>
          </Card>
          <Card>
            <CardHeader title="Grow faster" as="h2" />
            <p className="cl-muted">Students with at least three shared skills are most likely to accept. Add skills on your profile to improve suggestions.</p>
            <Button to="/profile" variant="secondary" size="sm" block>Update my skills</Button>
          </Card>
        </aside>
      </div>
    </div>
  )
}
