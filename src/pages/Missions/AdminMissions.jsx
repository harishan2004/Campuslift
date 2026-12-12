import { useEffect, useState } from 'react'
import { Badge, Button, EmptyState, useToast } from '../../components/shared'
import { PageHeader } from '../../components/browse/Browse'
import { fetchIsAdmin, fetchPendingMissions, setMissionStatus, setOrgVerified } from '../../lib/api/missions'
import { deadlineText } from './missionUtils'
import './Missions.css'

export default function AdminMissions({ user }) {
  const userId = user?.id
  const [admin, setAdmin] = useState(null)
  const [pending, setPending] = useState([])
  const { toast, showToast } = useToast()

  useEffect(() => {
    if (!userId) return undefined
    let live = true
    fetchIsAdmin().then((ok) => {
      if (!live) return
      setAdmin(ok)
      if (ok) fetchPendingMissions().then(({ data }) => live && setPending(data || []))
    })
    return () => { live = false }
  }, [userId])

  const decide = async (m, status) => {
    const { error } = await setMissionStatus(m.id, status)
    if (error) { showToast(error.message); return }
    setPending((list) => list.filter((x) => x.id !== m.id))
    showToast(status === 'open' ? 'Mission approved and live' : 'Mission rejected')
  }
  const verify = async (m) => {
    const { error } = await setOrgVerified(m.orgId, !m.verified)
    if (error) { showToast(error.message); return }
    setPending((list) => list.map((x) => (x.orgId === m.orgId ? { ...x, verified: !m.verified } : x)))
  }

  if (!userId || admin === false) {
    return <div className="cl-mod"><EmptyState icon="lock" title="Moderators only" text="You need a moderator account to review missions." action={<Button to="/missions" size="sm">Back to missions</Button>} /></div>
  }
  return (
    <div className="cl-mod">
      <PageHeader eyebrow="Moderation" title="Review missions" subtitle="Approve real, safe and honest missions. Reject anything misleading." />
      {admin === null ? <p>Loading…</p> : pending.length === 0 ? (
        <EmptyState icon="check" title="Nothing to review" text="New missions will appear here." />
      ) : (
        <ul className="cl-mission__list">
          {pending.map((m) => (
            <li key={m.id} className="cl-mission__rowitem" style={{ display: 'block' }}>
              <h3>{m.title}</h3>
              <p>{m.org} {m.verified ? <Badge tone="green">Verified</Badge> : <Badge tone="amber">Not verified</Badge>} · {m.category} · due {deadlineText(m.deadline)}</p>
              <p style={{ color: 'var(--cl-text)' }}>{m.summary}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                <Button size="sm" onClick={() => decide(m, 'open')}>Approve</Button>
                <Button size="sm" variant="secondary" onClick={() => decide(m, 'rejected')}>Reject</Button>
                <Button size="sm" variant="ghost" onClick={() => verify(m)}>{m.verified ? 'Remove verified mark' : 'Mark organisation verified'}</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {toast}
    </div>
  )
}
