import { useEffect, useMemo, useState } from 'react'
import { Button, CardSkeleton, DemoNote, EmptyState, Field, Modal, SearchInput, TabPanel, Tabs, useToast } from '../../components/shared'
import { BrowseLayout, FilterGroup, ListingCard, PageHeader, ResultsBar } from '../../components/browse/Browse'
import { STUDENTS } from '../../data/demoData'
import { fetchProfiles, sendRequest } from '../../lib/api/teamup'
import MyTeamProfile from './MyTeamProfile'
import Requests from './Requests'
import { addDemoInvite } from './teamDemoStore'
import './TeamUp.css'

// Sample students, mapped to the real profile shape. Used only when no live profiles are available.
const SAMPLE = STUDENTS.map((s) => ({
  id: `sample-${s.id}`, display_name: s.name, university: s.university, country: '', field_of_study: s.course,
  study_level: s.year, bio: s.headline, skills: s.skills || [], interests: s.interests || [], looking_for_team: true, demo: true,
}))

const TABS = [{ id: 'find', label: 'Find teammates' }, { id: 'requests', label: 'Requests' }, { id: 'me', label: 'My profile' }]

export default function TeamUpPage({ user }) {
  const userId = user?.id
  const [tab, setTab] = useState('find')
  const [state, setState] = useState({ loading: true, people: [], demo: false })
  const [query, setQuery] = useState('')
  const [lookingOnly, setLookingOnly] = useState('All')
  const [target, setTarget] = useState(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const { toast, showToast } = useToast()

  useEffect(() => {
    let live = true
    const fallback = () => live && setState({ loading: false, people: SAMPLE, demo: true })
    if (!userId) { Promise.resolve().then(fallback); return () => { live = false } }
    fetchProfiles(userId).then(({ data, error }) => {
      if (!live) return
      if (error || !data || data.length === 0) fallback()
      else setState({ loading: false, people: data, demo: false })
    })
    return () => { live = false }
  }, [userId])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return state.people.filter((p) =>
      (lookingOnly === 'All' || p.looking_for_team) &&
      (!q || [p.display_name, p.university, p.field_of_study, p.bio, ...(p.skills || []), ...(p.interests || [])].filter(Boolean).join(' ').toLowerCase().includes(q)))
  }, [state.people, query, lookingOnly])

  const reset = () => { setQuery(''); setLookingOnly('All') }

  const invite = async () => {
    if (target.demo) {
      addDemoInvite({ toName: target.display_name, toUniversity: target.university, message: message.trim() })
      showToast('Invite saved (sample student, not sent to anyone)')
    } else {
      setBusy(true)
      const { error } = await sendRequest(userId, target.id, message.trim())
      setBusy(false)
      if (error) { showToast(error.code === '23505' ? 'You already invited this student.' : error.message); return }
      showToast('Invite sent')
    }
    setTarget(null); setMessage('')
  }

  return (
    <div className="cl-mod">
      <PageHeader eyebrow="TeamUp" title="Find the right teammates" subtitle="Search by skill or interest, send a short invite, and build something together."
        stats={[{ value: state.people.length, label: state.demo ? 'Sample students' : 'Students' }]} />
      <div className="cl-teamup__tabs">
        <Tabs id="teamup" label="TeamUp sections" tabs={TABS} value={tab} onChange={setTab} />
      </div>

      <TabPanel tabsId="teamup" id="find" value={tab}>
        {state.demo && (
          <DemoNote>
            {userId ? 'No other students have created a teammate profile yet, so these are sample students.' : 'Sign in to find real students.'}{' '}
            They are not real people, and invites to them are not sent. <Button to={userId ? undefined : '/login'} variant="ghost" size="sm" onClick={userId ? () => setTab('me') : undefined}>{userId ? 'Create your profile' : 'Sign in'}</Button>
          </DemoNote>
        )}
        <BrowseLayout filters={
          <>
            <SearchInput label="Search students" placeholder="Search skills, interests, names" value={query} onChange={setQuery} />
            <FilterGroup title="Availability" name="avail" options={['All', 'Looking for a team']} value={lookingOnly === 'All' ? 'All' : 'Looking for a team'} onChange={(v) => setLookingOnly(v === 'All' ? 'All' : 'looking')} />
          </>
        }>
          <ResultsBar count={shown.length} noun={shown.length === 1 ? 'student' : 'students'} onReset={reset} />
          {state.loading ? <CardSkeleton lines={3} /> : shown.length === 0 ? (
            <EmptyState icon="users" title="No students match" text="Try a different skill or reset the filters." />
          ) : (
            <ul className="cl-listings">
              {shown.map((p) => (
                <ListingCard key={p.id} icon="user" theme="ocean" title={p.display_name}
                  subtitle={[p.field_of_study, p.university, p.study_level].filter(Boolean).join(' · ') || 'Student'}
                  description={p.bio}
                  badge={p.looking_for_team ? <span className="cl-listing__flag">Looking for a team</span> : null}
                  tags={p.skills}
                  extra={p.interests?.length ? <p className="cl-teamup__interests">Interested in: {p.interests.join(', ')}</p> : null}
                  actions={<Button size="sm" icon="send" onClick={() => setTarget(p)}>Invite to team</Button>} />
              ))}
            </ul>
          )}
        </BrowseLayout>
      </TabPanel>

      <TabPanel tabsId="teamup" id="requests" value={tab}><Requests user={user} /></TabPanel>
      <TabPanel tabsId="teamup" id="me" value={tab}><MyTeamProfile user={user} /></TabPanel>

      <Modal open={Boolean(target)} onClose={() => setTarget(null)} title={`Invite ${target?.display_name || ''}`}
        footer={<><Button variant="ghost" onClick={() => setTarget(null)}>Cancel</Button><Button onClick={invite} disabled={busy}>Send invite</Button></>}>
        <Field as="textarea" rows={4} maxLength={500} label="Add a short message (optional)" hint="Say what you are building and why you would like them on the team."
          value={message} onChange={(e) => setMessage(e.target.value)} />
      </Modal>
      {toast}
    </div>
  )
}
