import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Button, Card, CardHeader, Chip, ChipRow, DemoNote, EmptyState, Icon, Modal, SearchInput, Tabs, TabPanel } from '../../components/shared'
import JoinButton from '../../components/community/JoinButton'
import useDemo from '../../state/useDemo'
import { COMMUNITIES, POSTS, STUDENTS, formatAgo, formatCount, getStudent } from '../../data/demoData'
import '../Social/Social.css'

const CATEGORIES = [...new Set(COMMUNITIES.map((c) => c.category))]

function CircleCard({ circle, onOpen }) {
  const { joined } = useDemo()
  return (
    <li className="cl-ccard">
      <span className={`cl-ccard__cover cl-media--${circle.theme}`} aria-hidden="true"><Icon name={circle.icon} size={34} /></span>
      <div className="cl-ccard__body">
        <h3 className="cl-ccard__name">{circle.name}</h3>
        <p className="cl-ccard__meta">{formatCount(circle.members + (joined[circle.id] && circle.id !== 'c1' ? 1 : 0))} members · {circle.category}</p>
        <p className="cl-ccard__desc">{circle.description}</p>
        <div className="cl-ccard__actions">
          <JoinButton id={circle.id} name={circle.name} />
          <Button size="sm" variant="ghost" aria-label={`View ${circle.name}`} onClick={() => onOpen(circle)}>View</Button>
        </div>
      </div>
    </li>
  )
}

function CircleDialog({ circle, onClose }) {
  const posts = POSTS.filter((post) => post.communityId === circle.id)
  const members = STUDENTS.slice(circle.id.charCodeAt(1) % 6, (circle.id.charCodeAt(1) % 6) + 4)

  return (
    <Modal open onClose={onClose} title={circle.name} width={560}>
      <div className="cl-stack">
        <div className={`cl-ccard__cover cl-ccard__cover--wide cl-media--${circle.theme}`} aria-hidden="true"><Icon name={circle.icon} size={44} /></div>
        <p className="cl-ccard__meta">{formatCount(circle.members)} members · {circle.category}</p>
        <p className="cl-prose">{circle.description}</p>
        <div>
          <h3 className="cl-section-title">Members you might know</h3>
          <ul className="cl-avatarrow">
            {members.map((m) => <li key={m.id}><Avatar name={m.name} size={40} /><span>{m.name.split(' ')[0]}</span></li>)}
          </ul>
        </div>
        <div>
          <h3 className="cl-section-title">Recent discussion</h3>
          {posts.length === 0 ? (
            <p className="cl-muted">No recent discussions in this sample circle.</p>
          ) : (
            <ul className="cl-itemlist">
              {posts.map((post) => (
                <li key={post.id} className="cl-item">
                  <Avatar name={getStudent(post.authorId).name} size={36} />
                  <div className="cl-item__body">
                    <strong>{getStudent(post.authorId).name}</strong> <span className="cl-muted">· {formatAgo(post.minutesAgo)}</span>
                    <p>{post.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="cl-modal-actions">
          <Button variant="ghost" onClick={onClose}>Close</Button>
          <JoinButton id={circle.id} name={circle.name} />
        </div>
      </div>
    </Modal>
  )
}

export default function CirclesPage() {
  const { joined } = useDemo()
  const [tab, setTab] = useState('discover')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [open, setOpen] = useState(null)

  const joinedCount = COMMUNITIES.filter((c) => joined[c.id]).length
  const filtered = COMMUNITIES.filter((c) => {
    const text = `${c.name} ${c.category} ${c.description}`.toLowerCase()
    return text.includes(query.trim().toLowerCase()) && (category === 'All' || c.category === category)
  })
  const mine = filtered.filter((c) => joined[c.id])
  const tabs = [
    { id: 'discover', label: 'Discover' },
    { id: 'joined', label: 'My circles', count: joinedCount },
  ]

  const grid = (list, empty) =>
    list.length === 0 ? empty : <ul className="cl-cgrid">{list.map((c) => <CircleCard key={c.id} circle={c} onOpen={setOpen} />)}</ul>

  return (
    <div className="cl-page">
      <div className="cl-page__head">
        <div>
          <h1 className="cl-page__title">Campus Circles</h1>
          <p className="cl-page__sub">Communities for every interest, from code to cricket.</p>
        </div>
      </div>
      <DemoNote>These circles are fictional samples. Joining is a demo and resets on refresh.</DemoNote>

      <Card>
        <Tabs id="circ" label="Circle sections" tabs={tabs} value={tab} onChange={setTab} />
        <div className="cl-toolbar">
          <SearchInput label="Search circles" placeholder="Search circles" value={query} onChange={setQuery} />
        </div>
        <ChipRow label="Filter by category">
          {['All', ...CATEGORIES].map((c) => <Chip key={c} pressed={category === c} onClick={() => setCategory(c)}>{c}</Chip>)}
        </ChipRow>

        <TabPanel tabsId="circ" id="discover" value={tab}>
          {grid(filtered, <EmptyState icon="circles" title="No circles found" text="Try another category or search term." action={<Button size="sm" variant="secondary" onClick={() => { setQuery(''); setCategory('All') }}>Clear filters</Button>} />)}
        </TabPanel>
        <TabPanel tabsId="circ" id="joined" value={tab}>
          {grid(mine, <EmptyState icon="circles" title="You have not joined any circles here" text="Join one from Discover to see it listed." action={<Button size="sm" variant="secondary" onClick={() => setTab('discover')}>Browse circles</Button>} />)}
        </TabPanel>
      </Card>

      <Card>
        <CardHeader title="Start your own circle" as="h2" />
        <p className="cl-muted">Creating circles arrives with the full platform. For now, explore the samples above or <Link to="/">return to your feed</Link>.</p>
      </Card>

      {open && <CircleDialog circle={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
