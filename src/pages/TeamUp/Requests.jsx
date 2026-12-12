import { useCallback, useEffect, useState } from 'react'
import { Badge, Button, DemoNote, EmptyState, useToast } from '../../components/shared'
import { fetchRequests, respondToRequest, withdrawRequest } from '../../lib/api/teamup'
import { removeDemoInvite, useDemoInvites } from './teamDemoStore'

const tone = { pending: 'amber', accepted: 'green', declined: 'neutral' }

function Row({ r, mine, onRespond, onWithdraw }) {
  return (
    <li className="cl-mission__rowitem cl-teamup__req" style={{ display: 'grid' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h3>{r.other?.display_name || 'Student'} {r.demo && <Badge tone="amber">Sample</Badge>}</h3>
          <p>{r.other?.university || 'University not shared'} · {mine ? 'You invited them' : 'Invited you'}</p>
        </div>
        <Badge tone={tone[r.status]}>{r.status}</Badge>
      </div>
      {r.message && <p className="cl-teamup__msg">{r.message}</p>}
      <div className="cl-teamup__acts">
        {!mine && r.status === 'pending' && (
          <>
            <Button size="sm" onClick={() => onRespond(r, 'accepted')}>Accept</Button>
            <Button size="sm" variant="secondary" onClick={() => onRespond(r, 'declined')}>Decline</Button>
          </>
        )}
        {mine && r.status === 'pending' && <Button size="sm" variant="ghost" onClick={() => onWithdraw(r)}>Withdraw</Button>}
      </div>
    </li>
  )
}

export default function Requests({ user }) {
  const userId = user?.id
  const demoInvites = useDemoInvites()
  const [rows, setRows] = useState(null)
  const { toast, showToast } = useToast()

  const load = useCallback(async () => {
    const { data } = await fetchRequests(userId)
    setRows(data || [])
  }, [userId])

  useEffect(() => {
    if (!userId) return undefined
    let live = true
    fetchRequests(userId).then(({ data }) => live && setRows(data || []))
    return () => { live = false }
  }, [userId])

  const respond = async (r, status) => {
    const { error } = await respondToRequest(r.id, status)
    if (error) { showToast(error.message); return }
    showToast(status === 'accepted' ? 'Request accepted' : 'Request declined'); load()
  }
  const withdraw = async (r) => {
    if (r.demo) { removeDemoInvite(r.id); return }
    const { error } = await withdrawRequest(r.id)
    if (error) { showToast(error.message); return }
    showToast('Request withdrawn'); load()
  }

  const incoming = (rows || []).filter((r) => r.to_user === userId)
  const sent = [...demoInvites.map((d) => ({ ...d, other: { display_name: d.toName, university: d.toUniversity } })), ...(rows || []).filter((r) => r.from_user === userId)]

  return (
    <div>
      {!userId && <DemoNote>Sign in to see requests from real students. Invites you send to sample students appear below for this session only.</DemoNote>}
      {userId && (
        <>
          <h2 className="cl-mission__h2">Received</h2>
          {rows === null ? <p>Loading…</p> : incoming.length === 0 ? (
            <EmptyState icon="users" title="No requests yet" text="When another student invites you to team up, it will show here." />
          ) : <ul className="cl-mission__list">{incoming.map((r) => <Row key={r.id} r={r} onRespond={respond} />)}</ul>}
        </>
      )}
      <h2 className="cl-mission__h2">Sent</h2>
      {sent.length === 0 ? (
        <EmptyState icon="send" title="You have not invited anyone" text="Find a student with the skills your project needs and send a short, friendly invite." />
      ) : <ul className="cl-mission__list">{sent.map((r) => <Row key={r.id} r={r} mine onWithdraw={withdraw} />)}</ul>}
      {toast}
    </div>
  )
}
