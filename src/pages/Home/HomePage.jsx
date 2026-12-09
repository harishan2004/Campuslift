import { Fragment, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Badge, Button, DemoNote, EmptyState, Icon, Modal, Tabs, Tag, Card } from '../../components/shared'
import PostCard from '../../components/feed/PostCard'
import PostComposer from '../../components/feed/PostComposer'
import TrendingStrip from '../../components/feed/TrendingStrip'
import { CommunitiesScroller, PeopleScroller } from '../../components/feed/Scrollers'
import ProfileCard from '../../components/profile/ProfileCard'
import QuickLinks from '../../components/profile/QuickLinks'
import RightRail from './RightRail'
import useDemo from '../../state/useDemo'
import { PERSONA, formatAgo, getStudent } from '../../data/demoData'
import './Home.css'

const FILTERS = [
  { id: 'foryou', label: 'For You' },
  { id: 'network', label: 'My Network' },
  { id: 'campus', label: 'My Campus' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
]

const EMPTY_COPY = {
  network: ['No posts from your network yet', 'Connect with more students and their posts will show up here.'],
  campus: ['Nothing from your campus yet', 'Be the first to share something with your campus community.'],
  projects: ['No projects match this filter', 'Share a project to start the conversation.'],
  achievements: ['No achievements match this filter', 'Celebrate a win and inspire your campus.'],
  foryou: ['No posts match this filter', 'Try a different skill or clear the filter.'],
}

function matchesFilter(post, filter, connections) {
  if (filter === 'network') return post.authorId === PERSONA.id || connections[post.authorId] === 'connected'
  if (filter === 'campus') return getStudent(post.authorId)?.university === PERSONA.university
  if (filter === 'projects') return post.kind === 'project'
  if (filter === 'achievements') return post.kind === 'achievement'
  return true
}

export default function HomePage({ user }) {
  const { allPosts, connections, saved, toggleSave, liked, toggleLike } = useDemo()
  const [filter, setFilter] = useState('foryou')
  const [skill, setSkill] = useState(null)
  const [savedOpen, setSavedOpen] = useState(false)
  const [detail, setDetail] = useState(null)

  const visible = useMemo(
    () =>
      allPosts.filter(
        (post) => matchesFilter(post, filter, connections) && (!skill || post.tags?.includes(skill)),
      ),
    [allPosts, filter, skill, connections],
  )

  const savedPosts = allPosts.filter((post) => saved[post.id])

  function resetFilters() {
    setFilter('foryou')
    setSkill(null)
  }

  // Interludes sit between posts: people and communities on small screens
  // (where the sidebar is hidden) and trending content everywhere.
  const interludes = {
    1: <PeopleScroller key="people" />,
    3: <TrendingStrip key="trending" onOpen={setDetail} onSeeAll={() => { setSkill(null); setFilter('projects') }} />,
    5: <CommunitiesScroller key="circles" />,
  }

  const [emptyTitle, emptyText] = EMPTY_COPY[filter]

  return (
    <div className="cl-home">
      <aside className="cl-home__left cl-home-wide" aria-label="Your profile">
        <ProfileCard user={user} />
        <QuickLinks onOpenSaved={() => setSavedOpen(true)} />
      </aside>

      <section className="cl-home__feed" aria-label="Student feed">
        <div className="cl-home-narrow">
          <ProfileCard user={user} compact />
        </div>

        <PostComposer onPosted={resetFilters} />

        <Card flush className="cl-filters">
          <Tabs id="feed" label="Feed filter" tabs={FILTERS} value={filter} onChange={setFilter} />
        </Card>

        {skill && (
          <div className="cl-skillbar" role="status">
            Showing posts about <Badge tone="blue">{skill}</Badge>
            <Button size="sm" variant="ghost" icon="x" onClick={() => setSkill(null)}>Clear</Button>
          </div>
        )}

        {visible.length === 0 ? (
          <EmptyState
            icon="search"
            title={emptyTitle}
            text={emptyText}
            action={<Button size="sm" variant="secondary" onClick={resetFilters}>Show all posts</Button>}
          />
        ) : (
          visible.map((post, index) => (
            <Fragment key={post.id}>
              <PostCard post={post} />
              {interludes[index]}
            </Fragment>
          ))
        )}

        <div className="cl-home-narrow">
          <DemoNote>
            Everything on this page is fictional sample content. Interactions are not saved or sent to anyone.
          </DemoNote>
        </div>
      </section>

      <aside className="cl-home__right cl-home-wide" aria-label="Discover">
        <RightRail activeSkill={skill} onSkill={setSkill} />
      </aside>

      <Modal open={savedOpen} onClose={() => setSavedOpen(false)} title="Saved posts" width={520}>
        {savedPosts.length === 0 ? (
          <EmptyState icon="bookmark" title="No saved posts yet" text="Tap Save on any post to keep it here for later." />
        ) : (
          <ul className="cl-saved-list">
            {savedPosts.map((post) => {
              const author = getStudent(post.authorId)
              return (
                <li key={post.id}>
                  <Avatar name={author.name} size={40} />
                  <div>
                    <strong>{author.name}</strong>
                    <p>{post.text.length > 110 ? `${post.text.slice(0, 110)}…` : post.text}</p>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => toggleSave(post.id)}>Unsave</Button>
                </li>
              )
            })}
          </ul>
        )}
      </Modal>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        title={detail?.project?.title || detail?.achievement?.title || ''}
        width={520}
        footer={
          detail && (
            <>
              <Button
                variant={liked[detail.id] ? 'success' : 'secondary'}
                icon="heart"
                aria-pressed={Boolean(liked[detail.id])}
                onClick={() => toggleLike(detail.id)}
              >
                {liked[detail.id] ? 'Liked' : 'Like'}
              </Button>
              <Button onClick={() => setDetail(null)}>Close</Button>
            </>
          )
        }
      >
        {detail && (
          <div className="cl-detail">
            <div className="cl-detail__author">
              <Avatar name={getStudent(detail.authorId).name} size={44} />
              <div>
                <Link to={`/profile/${detail.authorId}`} onClick={() => setDetail(null)}>{getStudent(detail.authorId).name}</Link>
                <span>{getStudent(detail.authorId).university} · {formatAgo(detail.minutesAgo)}</span>
              </div>
            </div>
            <p>{detail.project?.summary || detail.text}</p>
            <div className="cl-detail__tags">
              {detail.project && <Badge tone="blue" icon="code">{detail.project.status}</Badge>}
              {detail.achievement && <Badge tone="green" icon="trophy">{detail.achievement.badge}</Badge>}
              {(detail.project?.stack || detail.tags || []).map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
            <p className="cl-detail__note">
              <Icon name="info" size={14} /> Sample content for demonstration.
            </p>
          </div>
        )}
      </Modal>
    </div>
  )
}
