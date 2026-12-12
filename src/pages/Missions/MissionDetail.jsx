import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Card, CardHeader, DemoBadge, DemoNote, EmptyState, Field, Modal, Stepper, useToast, CardSkeleton } from '../../components/shared'
import { PageHeader } from '../../components/browse/Browse'
import {
  fetchMyParticipation, fetchParticipantCount, joinMission, submitWork, withdrawFromMission,
} from '../../lib/api/missions'
import { Lines } from './missionUi'
import { deadlineText, isPast } from './missionUtils'
import { setDemoParticipation, useDemoParticipations } from './demoStore'
import { useMission } from './useMissions'
import './Missions.css'

const isUrl = (value) => /^https?:\/\/\S+\.\S+/i.test(value.trim())

export default function MissionDetail({ user }) {
  const { missionId } = useParams()
  const { loading, mission } = useMission(missionId)
  const demoState = useDemoParticipations()
  const [livePart, setLivePart] = useState(null)
  const [count, setCount] = useState(null)
  const [busy, setBusy] = useState(false)
  const [submitOpen, setSubmitOpen] = useState(false)
  const [url, setUrl] = useState('')
  const [note, setNote] = useState('')
  const [urlError, setUrlError] = useState('')
  const { toast, showToast } = useToast()
  const userId = user?.id

  useEffect(() => {
    if (!mission || mission.demo) return undefined
    let live = true
    fetchParticipantCount(mission.id).then((n) => live && setCount(n))
    if (userId) fetchMyParticipation(userId, mission.id).then(({ data }) => live && setLivePart(data))
    return () => { live = false }
  }, [mission, userId])

  if (loading) return <div className="cl-mod"><CardSkeleton lines={5} /></div>
  if (!mission) {
    return (
      <div className="cl-mod">
        <EmptyState icon="target" title="Mission not found" text="It may have been closed or is not published yet."
          action={<Button to="/missions" size="sm">Back to missions</Button>} />
      </div>
    )
  }

  const part = mission.demo ? demoState[mission.id] : livePart
  const joined = part && part.status !== 'withdrawn'
  const submitted = part?.status === 'submitted'
  const closed = mission.status !== 'open' || isPast(mission.deadline)
  const current = submitted ? 4 : joined ? 2 : 1

  const run = async (action, okMessage) => {
    setBusy(true)
    const { error } = await action()
    setBusy(false)
    if (error) { showToast(error.message || 'Something went wrong. Please try again.'); return false }
    showToast(okMessage)
    return true
  }

  const join = async () => {
    if (mission.demo) { setDemoParticipation(mission.id, { status: 'joined' }); showToast('Joined (sample mission, not recorded)'); return }
    const { data, error } = await joinMission(userId, mission.id)
    if (error) { showToast(error.code === '23505' ? 'You have already joined this mission.' : error.message); return }
    setLivePart(data); setCount((n) => (n == null ? n : n + 1)); showToast('You joined this mission')
  }

  const withdraw = async () => {
    if (mission.demo) { setDemoParticipation(mission.id, { status: 'withdrawn' }); return }
    if (await run(() => withdrawFromMission(userId, mission.id), 'You left this mission')) {
      setLivePart({ ...livePart, status: 'withdrawn' }); setCount((n) => (n == null ? n : Math.max(0, n - 1)))
    }
  }

  const submit = async () => {
    if (!isUrl(url)) { setUrlError('Enter a full link starting with http:// or https://'); return }
    setUrlError('')
    if (mission.demo) {
      setDemoParticipation(mission.id, { status: 'submitted', submission_url: url.trim(), submission_note: note })
      setSubmitOpen(false); showToast('Submitted (sample mission, not recorded)'); return
    }
    setBusy(true)
    const { data, error } = await submitWork(userId, mission.id, { url: url.trim(), note: note.trim() })
    setBusy(false)
    if (error) { showToast(error.message); return }
    setLivePart(data); setSubmitOpen(false); showToast('Work submitted')
  }

  const canAct = mission.demo || userId
  const action = !canAct ? <Button to="/login" block>Sign in to join</Button>
    : closed && !joined ? <Button block disabled>Mission closed</Button>
    : !joined ? <Button block icon="rocket" onClick={join}>Join this mission</Button>
    : <>
        <Button block icon="check" onClick={() => { setUrl(part.submission_url || ''); setNote(part.submission_note || ''); setSubmitOpen(true) }} disabled={closed && !submitted}>
          {submitted ? 'Update submission' : 'Submit your work'}
        </Button>
        <Button block variant="ghost" onClick={withdraw} disabled={busy}>Leave mission</Button>
      </>

  return (
    <div className="cl-mod">
      <PageHeader eyebrow={`${mission.category} · ${mission.difficulty}`} title={mission.title} subtitle={`${mission.org}${mission.verified ? ' (verified organisation)' : ''}`} />
      {mission.demo && <DemoNote>Sample mission for demonstration. It is not a real challenge, sponsor or prize, and joining is not recorded.</DemoNote>}
      <div className="cl-mission">
        <div className="cl-mission__main">
          <section className="cl-mission__section"><h2>Challenge overview</h2><p>{mission.summary}</p></section>
          {[['Problem statement', 'problem'], ['Objectives', 'objectives'], ['Requirements', 'requirements'], ['Eligibility', 'eligibility'], ['Deliverables', 'deliverables'], ['Evaluation criteria', 'evaluation']].map(([title, key]) => (
            <section className="cl-mission__section" key={key}><h2>{title}</h2><Lines text={mission[key]} /></section>
          ))}
          <section className="cl-mission__section"><h2>Skills</h2>
            <ul className="cl-listing__tags" style={{ padding: 0 }}>{mission.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>
        </div>
        <aside className="cl-mission__side" aria-label="Participation">
          <Card>
            <CardHeader title="Your participation" />
            <div className="cl-mission__facts-wrap" style={{ display: 'grid', gap: 'var(--cl-space-4)' }}>
              <Stepper label="Mission progress" current={current} steps={[{ label: 'Discover the mission' }, { label: 'Join' }, { label: 'Build your solution' }, { label: 'Submit your work' }]} />
              {action}
              {submitted && <Badge tone="green" icon="check">Submitted</Badge>}
              {part?.submission_url && <a href={part.submission_url} target="_blank" rel="noopener noreferrer">Your submitted link</a>}
              <p style={{ margin: 0, fontSize: 'var(--cl-text-xs)', color: 'var(--cl-text-muted)' }}>
                Achievements here are self-reported until the organiser reviews them. CampusLift does not issue certificates.
              </p>
            </div>
          </Card>
          <Card>
            <CardHeader title="Details" />
            <dl className="cl-mission__facts">
              <div><dt>Status</dt><dd>{closed ? 'Closed' : 'Open'}</dd></div>
              <div><dt>Deadline</dt><dd>{deadlineText(mission.deadline)}</dd></div>
              <div><dt>Difficulty</dt><dd style={{ textTransform: 'capitalize' }}>{mission.difficulty}</dd></div>
              {!mission.demo && count != null && <div><dt>Participants</dt><dd>{count}</dd></div>}
              <div><dt>Listing</dt><dd>{mission.demo ? <DemoBadge>Sample</DemoBadge> : mission.sponsored ? 'Sponsored' : 'Community'}</dd></div>
            </dl>
          </Card>
          <Link to="/missions">All missions</Link>
        </aside>
      </div>
      <Modal open={submitOpen} onClose={() => setSubmitOpen(false)} title="Submit your work"
        footer={<><Button variant="ghost" onClick={() => setSubmitOpen(false)}>Cancel</Button><Button onClick={submit} disabled={busy}>Submit</Button></>}>
        <div style={{ display: 'grid', gap: 'var(--cl-space-4)' }}>
          <Field label="Link to your work" placeholder="https://github.com/you/project" value={url} onChange={(e) => setUrl(e.target.value)}
            hint={urlError || 'A public link to your repository, slides, document or demo.'} aria-invalid={Boolean(urlError)} />
          <Field as="textarea" rows={4} label="Note to the organiser (optional)" maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
      </Modal>
      {toast}
    </div>
  )
}
