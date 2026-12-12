import { useEffect, useState } from 'react'
import { Button, Card, CardHeader, DemoNote, Field, useToast } from '../../components/shared'
import { fetchMyProfile, saveMyProfile } from '../../lib/api/teamup'

const LEVELS = ['', 'First year', 'Undergraduate', 'Postgraduate', 'Final year', 'Graduate']
const toList = (text) => text.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 15)

export default function MyTeamProfile({ user }) {
  const userId = user?.id
  const [form, setForm] = useState({ display_name: '', university: '', country: '', field_of_study: '', study_level: '', bio: '', skills: '', interests: '', looking_for_team: true })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const { toast, showToast } = useToast()

  useEffect(() => {
    if (!userId) return undefined
    let live = true
    fetchMyProfile(userId).then(({ data }) => {
      if (!live || !data) return
      setForm({
        display_name: data.display_name || '', university: data.university || '', country: data.country || '',
        field_of_study: data.field_of_study || '', study_level: data.study_level || '', bio: data.bio || '',
        skills: (data.skills || []).join(', '), interests: (data.interests || []).join(', '), looking_for_team: data.looking_for_team,
      })
    })
    return () => { live = false }
  }, [userId])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const save = async (e) => {
    e.preventDefault()
    if (form.display_name.trim().length < 2) { setError('Enter the name other students will see.'); return }
    setError('')
    setBusy(true)
    const { error: err } = await saveMyProfile(userId, {
      display_name: form.display_name.trim(), university: form.university.trim() || null, country: form.country.trim() || null,
      field_of_study: form.field_of_study.trim() || null, study_level: form.study_level || null, bio: form.bio.trim() || null,
      skills: toList(form.skills), interests: toList(form.interests), looking_for_team: form.looking_for_team,
    })
    setBusy(false)
    if (err) setError(err.message); else showToast('Teammate profile saved')
  }

  if (!userId) {
    return <DemoNote>Sign in to create your teammate profile so other students can find you.</DemoNote>
  }
  return (
    <Card>
      <CardHeader title="Your teammate profile" />
      <p className="cl-cc__muted" style={{ margin: '0 0 var(--cl-space-4)' }}>
        Other signed-in students can see this. Share only what you are comfortable with, and never put contact details or private information in your bio.
      </p>
      <form className="cl-mission__form" onSubmit={save}>
        <Field label="Display name" value={form.display_name} onChange={set('display_name')} maxLength={80} required />
        <div className="cl-mission__row">
          <Field label="University or college" value={form.university} onChange={set('university')} />
          <Field label="Country" value={form.country} onChange={set('country')} />
        </div>
        <div className="cl-mission__row">
          <Field label="Field of study" value={form.field_of_study} onChange={set('field_of_study')} />
          <Field as="select" label="Study level" value={form.study_level} onChange={set('study_level')}>
            {LEVELS.map((l) => <option key={l} value={l}>{l || 'Prefer not to say'}</option>)}
          </Field>
        </div>
        <Field as="textarea" rows={3} label="About you" maxLength={400} value={form.bio} onChange={set('bio')} />
        <Field label="Skills (comma separated)" placeholder="React, Python, Design" value={form.skills} onChange={set('skills')} />
        <Field label="Interests (comma separated)" placeholder="Climate, AI, Education" value={form.interests} onChange={set('interests')} />
        <label className="cl-teamup__check">
          <input type="checkbox" checked={form.looking_for_team} onChange={(e) => setForm((f) => ({ ...f, looking_for_team: e.target.checked }))} />
          I am looking for teammates
        </label>
        {error && <p role="alert" style={{ color: 'var(--cl-danger)', margin: 0 }}>{error}</p>}
        <div><Button type="submit" disabled={busy}>Save profile</Button></div>
      </form>
      {toast}
    </Card>
  )
}
