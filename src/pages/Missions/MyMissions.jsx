import { useEffect, useState } from 'react'
import { Badge, Button, EmptyState } from '../../components/shared'
import { PageHeader } from '../../components/browse/Browse'
import { DEMO_MISSIONS } from '../../data/missions'
import { fetchMyOrg, fetchMyParticipations, fetchOrgMissions, fetchSubmissions } from '../../lib/api/missions'
import { deadlineText, statusTone } from './missionUtils'
import { useDemoParticipations } from './demoStore'
import './Missions.css'

function Submissions({ missionId }) {
  const [rows, setRows] = useState(null)
  useEffect(() => {
    let live = true
    fetchSubmissions(missionId).then(({ data }) => live && setRows(data || []))
    return () => { live = false }
  }, [missionId])
  if (rows === null) return <p>Loading…</p>
  if (rows.length === 0) return <p style={{ margin: 0 }}>No participants yet.</p>
  return (
    <ul className="cl-mission__list">
      {rows.map((r) => (
        <li key={r.user_id} className="cl-mission__rowitem">
          <div><h3>{r.profile?.display_name || 'Student'}</h3><p>{r.profile?.university || 'University not shared'} · {r.status}</p></div>
          {r.submission_url ? <a href={r.submission_url} target="_blank" rel="noopener noreferrer">View submission</a> : <span>Not submitted yet</span>}
        </li>
      ))}
    </ul>
  )
}

export default function MyMissions({ user }) {
  const userId = user?.id
  const demo = useDemoParticipations()
  const [joined, setJoined] = useState([])
  const [posted, setPosted] = useState([])
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!userId) return undefined
    let live = true
    fetchMyParticipations(userId).then(({ data }) => live && setJoined((data || []).filter((p) => p.status !== 'withdrawn')))
    fetchMyOrg(userId).then(({ data: org }) => org && fetchOrgMissions(org.id).then(({ data }) => live && setPosted(data || [])))
    return () => { live = false }
  }, [userId])

  const demoJoined = DEMO_MISSIONS.filter((m) => demo[m.id] && demo[m.id].status !== 'withdrawn')

  return (
    <div className="cl-mod">
      <PageHeader eyebrow="Campus Missions" title="My missions" subtitle="Missions you joined and missions you posted." />
      <h2 className="cl-mission__h2">Joined</h2>
      {joined.length === 0 && demoJoined.length === 0 ? (
        <EmptyState icon="target" title="You have not joined a mission yet" text="Browse missions and join one that fits your skills." action={<Button to="/missions" size="sm">Browse missions</Button>} />
      ) : (
        <ul className="cl-mission__list">
          {joined.map((p) => (
            <li key={p.mission_id} className="cl-mission__rowitem">
              <div><h3>{p.missions?.title}</h3><p>{p.status === 'submitted' ? 'Submitted' : 'In progress'} · due {deadlineText(p.missions?.deadline)}</p></div>
              <Button to={`/missions/${p.mission_id}`} variant="secondary" size="sm">Open</Button>
            </li>
          ))}
          {demoJoined.map((m) => (
            <li key={m.id} className="cl-mission__rowitem">
              <div><h3>{m.title} <Badge tone="amber">Sample</Badge></h3><p>{demo[m.id].status === 'submitted' ? 'Submitted' : 'In progress'} (not recorded)</p></div>
              <Button to={`/missions/${m.id}`} variant="secondary" size="sm">Open</Button>
            </li>
          ))}
        </ul>
      )}
      {userId && (
        <>
          <h2 className="cl-mission__h2">Posted</h2>
          {posted.length === 0 ? (
            <EmptyState icon="flag" title="You have not posted a mission" text="Organisations and clubs can post challenges for students." action={<Button to="/missions/new" size="sm">Post a mission</Button>} />
          ) : (
            <ul className="cl-mission__list">
              {posted.map((m) => (
                <li key={m.id} className="cl-mission__rowitem" style={{ display: 'block' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                    <div><h3>{m.title}</h3><p><Badge tone={statusTone[m.status]}>{m.status}</Badge> · due {deadlineText(m.deadline)}</p></div>
                    {m.status === 'open' || m.status === 'closed'
                      ? <Button variant="secondary" size="sm" onClick={() => setOpen(open === m.id ? null : m.id)}>{open === m.id ? 'Hide participants' : 'Participants'}</Button>
                      : <span>{m.status === 'pending' ? 'Awaiting moderator review' : 'Not approved'}</span>}
                  </div>
                  {open === m.id && <div style={{ marginTop: 12 }}><Submissions missionId={m.id} /></div>}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      {!userId && <p>Sign in to see your recorded missions. <Button to="/login" variant="ghost" size="sm">Sign in</Button></p>}
    </div>
  )
}
