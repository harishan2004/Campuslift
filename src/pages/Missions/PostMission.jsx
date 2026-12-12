import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, DemoNote, EmptyState, Field } from '../../components/shared'
import { PageHeader } from '../../components/browse/Browse'
import { DIFFICULTIES, MISSION_CATEGORIES } from '../../data/missions'
import { createMission, createOrg, fetchMyOrg } from '../../lib/api/missions'
import './Missions.css'

const EMPTY = { title: '', category: MISSION_CATEGORIES[0], difficulty: 'beginner', summary: '', problem: '', objectives: '', requirements: '', eligibility: '', deliverables: '', evaluation: '', skills: '', deadline: '' }
const minDate = () => new Date(Date.now() + 86400000).toISOString().slice(0, 10)

export default function PostMission({ user }) {
  const userId = user?.id
  const [org, setOrg] = useState(undefined)
  const [orgForm, setOrgForm] = useState({ name: '', website: '', description: '' })
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!userId) return undefined
    let live = true
    fetchMyOrg(userId).then(({ data, error }) => live && setOrg(error ? null : data))
    return () => { live = false }
  }, [userId])

  if (!userId) {
    return <div className="cl-mod"><EmptyState icon="lock" title="Sign in to post a mission" text="Organisations and clubs need an account so students can trust who posted a mission." action={<Button to="/login" size="sm">Sign in</Button>} /></div>
  }
  if (done) {
    return <div className="cl-mod"><EmptyState icon="check" title="Mission submitted for review" text="It goes live after a CampusLift moderator approves it. You can track its status under My missions." action={<Button to="/missions/mine" size="sm">My missions</Button>} /></div>
  }

  const setF = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const saveOrg = async (e) => {
    e.preventDefault()
    if (orgForm.name.trim().length < 2) { setMessage('Enter your organisation or club name.'); return }
    setBusy(true)
    const { data, error } = await createOrg(userId, { ...orgForm, name: orgForm.name.trim() })
    setBusy(false)
    if (error) setMessage(error.message); else { setOrg(data); setMessage('') }
  }

  const submit = async (e) => {
    e.preventDefault()
    const next = {}
    if (form.title.trim().length < 5) next.title = 'Give your mission a clear title (at least 5 characters).'
    if (!form.summary.trim()) next.summary = 'Add a short summary.'
    if (!form.deadline || form.deadline < minDate()) next.deadline = 'Choose a deadline in the future.'
    setErrors(next)
    if (Object.keys(next).length) return
    setBusy(true)
    const skills = form.skills.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 10)
    const { error } = await createMission(org.id, { ...form, title: form.title.trim(), skills })
    setBusy(false)
    if (error) setMessage(error.message); else setDone(true)
  }

  return (
    <div className="cl-mod">
      <PageHeader eyebrow="For organisations and clubs" title="Post a mission" subtitle="Describe a real challenge. Students will join, build and submit their work." />
      <DemoNote>Every mission is reviewed by a moderator before students can see it. Do not invent prizes or sponsorships you cannot deliver.</DemoNote>
      {org === undefined ? <p>Loading…</p> : org === null ? (
        <form className="cl-mission__form" onSubmit={saveOrg}>
          <h2 className="cl-mission__h2">First, tell us who you are</h2>
          <Field label="Organisation or club name" value={orgForm.name} onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })} required />
          <Field label="Website (optional)" type="url" placeholder="https://" value={orgForm.website} onChange={(e) => setOrgForm({ ...orgForm, website: e.target.value })} />
          <Field as="textarea" rows={3} label="What does your organisation do? (optional)" value={orgForm.description} onChange={(e) => setOrgForm({ ...orgForm, description: e.target.value })} />
          {message && <p role="alert" style={{ color: 'var(--cl-danger)', margin: 0 }}>{message}</p>}
          <div><Button type="submit" disabled={busy}>Continue</Button></div>
        </form>
      ) : (
        <form className="cl-mission__form" onSubmit={submit} noValidate>
          <p style={{ margin: 0 }}>Posting as <strong>{org.name}</strong>{org.verified ? ' (verified)' : ' (not yet verified)'}.</p>
          <Field label="Mission title" value={form.title} onChange={setF('title')} hint={errors.title} aria-invalid={Boolean(errors.title)} maxLength={160} />
          <div className="cl-mission__row">
            <Field as="select" label="Category" value={form.category} onChange={setF('category')}>{MISSION_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Field>
            <Field as="select" label="Difficulty" value={form.difficulty} onChange={setF('difficulty')}>{DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}</Field>
          </div>
          <Field as="textarea" rows={2} label="Summary" value={form.summary} onChange={setF('summary')} hint={errors.summary} aria-invalid={Boolean(errors.summary)} />
          {[['problem', 'Problem statement'], ['objectives', 'Objectives (one per line)'], ['requirements', 'Requirements (one per line)'], ['eligibility', 'Eligibility'], ['deliverables', 'Deliverables (one per line)'], ['evaluation', 'Evaluation criteria (one per line)']].map(([key, label]) => (
            <Field key={key} as="textarea" rows={3} label={label} value={form[key]} onChange={setF(key)} />
          ))}
          <Field label="Skills (comma separated)" placeholder="Python, Research, Design" value={form.skills} onChange={setF('skills')} />
          <Field label="Deadline" type="date" min={minDate()} value={form.deadline} onChange={setF('deadline')} hint={errors.deadline} aria-invalid={Boolean(errors.deadline)} />
          {message && <p role="alert" style={{ color: 'var(--cl-danger)', margin: 0 }}>{message}</p>}
          <div style={{ display: 'flex', gap: 'var(--cl-space-2)' }}><Button type="submit" disabled={busy}>Submit for review</Button><Button to="/missions" variant="ghost">Cancel</Button></div>
        </form>
      )}
      <p><Link to="/missions">Back to missions</Link></p>
    </div>
  )
}
