import { Link, useSearchParams } from 'react-router-dom'
import { Badge, Button, Card, CardHeader, Chip, ChipRow, DemoNote, EmptyState, Icon, SearchInput, Tag } from '../../components/shared'
import PersonRow from '../../components/profile/PersonRow'
import CommunityRow from '../../components/community/CommunityRow'
import OpportunityRow from '../../components/opportunity/OpportunityRow'
import useDemo from '../../state/useDemo'
import { COMMUNITIES, EVENTS, OPPORTUNITIES, POPULAR_SKILLS, POSTS, SPOTLIGHT, STUDENTS, formatEventDate, getStudent } from '../../data/demoData'
import '../Social/Social.css'

const has = (text, q) => text.toLowerCase().includes(q)

function EventRow({ event }) {
  const date = formatEventDate(event.inDays)
  return (
    <li className="cl-item">
      <span className="cl-date" aria-hidden="true"><b>{date.day}</b>{date.month}</span>
      <div className="cl-item__body"><strong>{event.title}</strong><p>{date.long} · {event.place}</p></div>
    </li>
  )
}

function ProjectCard({ post }) {
  const author = getStudent(post.authorId)
  return (
    <li className="cl-item cl-item--card">
      <span className="cl-item__icon cl-media--ocean" aria-hidden="true"><Icon name="code" size={20} /></span>
      <div className="cl-item__body">
        <strong>{post.project.title}</strong>
        <p>{post.project.summary}</p>
        <p className="cl-muted">by <Link to={`/profile/${author.id}`}>{author.name}</Link> · {post.likes} likes</p>
        <div className="cl-item__tags">{post.project.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
      </div>
    </li>
  )
}

export default function DiscoverPage() {
  const [params, setParams] = useSearchParams()
  const { joined } = useDemo()
  const query = params.get('q') || ''
  const q = query.trim().toLowerCase()

  const setQuery = (value) => setParams(value ? { q: value } : {}, { replace: true })

  const projects = POSTS.filter((p) => p.project)
  const spotlight = getStudent(SPOTLIGHT.studentId)

  const found = q && {
    students: STUDENTS.filter((s) => has(`${s.name} ${s.headline} ${s.course} ${s.university} ${s.skills.join(' ')}`, q)),
    projects: projects.filter((p) => has(`${p.project.title} ${p.project.summary} ${p.project.stack.join(' ')}`, q)),
    circles: COMMUNITIES.filter((c) => has(`${c.name} ${c.category} ${c.description}`, q)),
    opportunities: OPPORTUNITIES.filter((o) => has(`${o.title} ${o.org} ${o.type}`, q)),
    events: EVENTS.filter((e) => has(`${e.title} ${e.place}`, q)),
  }
  const total = found ? Object.values(found).reduce((n, list) => n + list.length, 0) : 0

  return (
    <div className="cl-page">
      <div className="cl-page__head">
        <div>
          <h1 className="cl-page__title">Discover</h1>
          <p className="cl-page__sub">Find students, projects, circles, events and opportunities.</p>
        </div>
      </div>
      <Card>
        <SearchInput label="Search Discover" placeholder="Search students, projects, circles, events…" value={query} onChange={setQuery} />
        <div className="cl-skillchips">
          <ChipRow label="Popular skills">
            {POPULAR_SKILLS.map((skill) => (
              <Chip key={skill} pressed={q === skill.toLowerCase()} onClick={() => setQuery(q === skill.toLowerCase() ? '' : skill)}>{skill}</Chip>
            ))}
          </ChipRow>
        </div>
      </Card>
      <DemoNote>Everything on this page is fictional sample content.</DemoNote>

      {found ? (
        total === 0 ? (
          <EmptyState icon="search" title={`No results for “${query}”`} text="Check the spelling or try a broader term such as a skill or course."
            action={<Button size="sm" variant="secondary" onClick={() => setQuery('')}>Clear search</Button>} />
        ) : (
          <div className="cl-stack" aria-live="polite">
            <p className="cl-muted">{total} result{total > 1 ? 's' : ''} for “{query}”</p>
            {found.students.length > 0 && <Card><CardHeader title={`Students (${found.students.length})`} as="h2" /><div className="cl-peoplelist">{found.students.map((s) => <PersonRow key={s.id} id={s.id} />)}</div></Card>}
            {found.projects.length > 0 && <Card><CardHeader title={`Projects (${found.projects.length})`} as="h2" /><ul className="cl-itemlist">{found.projects.map((p) => <ProjectCard key={p.id} post={p} />)}</ul></Card>}
            {found.circles.length > 0 && <Card><CardHeader title={`Circles (${found.circles.length})`} as="h2" /><div className="cl-peoplelist">{found.circles.map((c) => <CommunityRow key={c.id} community={c} />)}</div></Card>}
            {found.opportunities.length > 0 && <Card><CardHeader title={`Opportunities (${found.opportunities.length})`} as="h2" /><div className="cl-peoplelist">{found.opportunities.map((o) => <OpportunityRow key={o.id} item={o} />)}</div></Card>}
            {found.events.length > 0 && <Card><CardHeader title={`Events (${found.events.length})`} as="h2" /><ul className="cl-itemlist">{found.events.map((e) => <EventRow key={e.id} event={e} />)}</ul></Card>}
          </div>
        )
      ) : (
        <div className="cl-split">
          <div className="cl-stack">
            <Card>
              <CardHeader title="Trending projects" as="h2" />
              <ul className="cl-itemlist">{[...projects].sort((a, b) => b.likes - a.likes).map((p) => <ProjectCard key={p.id} post={p} />)}</ul>
            </Card>
            <Card>
              <CardHeader title="Upcoming events" as="h2" />
              <ul className="cl-itemlist">{EVENTS.map((e) => <EventRow key={e.id} event={e} />)}</ul>
            </Card>
            <Card>
              <CardHeader title="Opportunities" as="h2" action={<Button to="/opportunities" size="sm" variant="ghost">See all</Button>} />
              <div className="cl-peoplelist">{OPPORTUNITIES.slice(0, 3).map((o) => <OpportunityRow key={o.id} item={o} />)}</div>
            </Card>
          </div>
          <aside className="cl-split__side" aria-label="Recommendations">
            <Card>
              <CardHeader title="Student spotlight" as="h2" action={<Badge tone="amber">Sample</Badge>} />
              <PersonRow id={spotlight.id} />
              <p className="cl-muted">{SPOTLIGHT.blurb}</p>
            </Card>
            <Card>
              <CardHeader title="Recommended students" as="h2" />
              <div className="cl-peoplelist">{STUDENTS.slice(5, 9).map((s) => <PersonRow key={s.id} id={s.id} />)}</div>
            </Card>
            <Card>
              <CardHeader title="Circles to join" as="h2" />
              <div className="cl-peoplelist">{COMMUNITIES.filter((c) => !joined[c.id]).slice(0, 3).map((c) => <CommunityRow key={c.id} community={c} />)}</div>
            </Card>
          </aside>
        </div>
      )}
    </div>
  )
}
