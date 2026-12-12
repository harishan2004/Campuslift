import { useMemo, useState } from 'react'
import { Badge, Button, DemoBadge, DemoNote, EmptyState, SearchInput, CardSkeleton } from '../../components/shared'
import { BrowseLayout, FilterGroup, ListingCard, PageHeader, ResultsBar } from '../../components/browse/Browse'
import { DIFFICULTIES, MISSION_CATEGORIES } from '../../data/missions'
import { deadlineText, isPast, statusTone } from './missionUtils'
import { useMissionList } from './useMissions'
import './Missions.css'

export default function MissionsPage() {
  const { loading, missions, demo, failed } = useMissionList()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return missions.filter((m) =>
      (category === 'All' || m.category === category) &&
      (difficulty === 'All' || m.difficulty === difficulty) &&
      (!q || [m.title, m.org, m.summary, ...m.skills].join(' ').toLowerCase().includes(q)))
  }, [missions, query, category, difficulty])

  const reset = () => { setQuery(''); setCategory('All'); setDifficulty('All') }
  const openCount = missions.filter((m) => m.status === 'open' && !isPast(m.deadline)).length

  return (
    <div className="cl-mod">
      <PageHeader
        eyebrow="Campus Missions"
        title="Real challenges. Real teammates. Real proof."
        subtitle="Pick a mission, build something, submit your work and add it to your journey."
        stats={[{ value: openCount, label: demo ? 'Sample missions' : 'Open missions' }, { value: MISSION_CATEGORIES.length, label: 'Categories' }]}
      />
      <div className="cl-mission__bar">
        <Button to="/missions/mine" variant="secondary" size="sm" icon="flag">My missions</Button>
        <Button to="/missions/new" size="sm" icon="plus">Post a mission</Button>
      </div>
      {demo && (
        <DemoNote>
          {failed
            ? 'Live missions could not be loaded, so these are sample missions. '
            : 'No live missions are published yet, so these are sample missions. '}
          They are not real challenges, sponsors or prizes, and joining them is not recorded.
        </DemoNote>
      )}
      <BrowseLayout
        filters={
          <>
            <SearchInput label="Search missions" placeholder="Search missions, skills" value={query} onChange={setQuery} />
            <FilterGroup title="Category" name="category" options={['All', ...MISSION_CATEGORIES]} value={category} onChange={setCategory} />
            <FilterGroup title="Difficulty" name="difficulty" options={['All', ...DIFFICULTIES]} value={difficulty} onChange={setDifficulty} />
          </>
        }
      >
        <ResultsBar count={shown.length} noun={shown.length === 1 ? 'mission' : 'missions'} onReset={reset} />
        {loading ? <CardSkeleton lines={4} /> : shown.length === 0 ? (
          <EmptyState icon="target" title="No missions match" text="Try a different search or reset the filters." />
        ) : (
          <ul className="cl-listings">
            {shown.map((m) => (
              <ListingCard
                key={m.id}
                icon="target"
                theme="ocean"
                badge={<div className="cl-mission__badges">
                  <Badge tone={isPast(m.deadline) ? 'neutral' : statusTone[m.status]}>{isPast(m.deadline) ? 'Closed' : m.status === 'open' ? 'Open' : 'Closed'}</Badge>
                  {m.demo && <DemoBadge>Sample</DemoBadge>}
                  {m.sponsored && <Badge tone="blue">Sponsored</Badge>}
                </div>}
                title={m.title}
                subtitle={`${m.org} · ${m.category}`}
                description={m.summary}
                meta={[{ icon: 'clock', text: deadlineText(m.deadline) }, { icon: 'layers', text: m.difficulty }]}
                tags={m.skills}
                actions={<Button to={`/missions/${m.id}`} size="sm">View mission</Button>}
              />
            ))}
          </ul>
        )}
      </BrowseLayout>
    </div>
  )
}
