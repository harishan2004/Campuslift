import { Avatar, Button, Card, CardHeader, Icon } from '../shared'
import { POSTS, formatCount, getStudent } from '../../data/demoData'

// "Trending student content": the most-liked project and achievement posts.
const TRENDING = POSTS.filter((post) => post.project || post.achievement)
  .sort((a, b) => b.likes - a.likes)
  .slice(0, 4)

export default function TrendingStrip({ onOpen, onSeeAll }) {
  return (
    <Card className="cl-strip-card" aria-label="Trending student content">
      <CardHeader
        title="Trending on campus"
        action={
          <Button size="sm" variant="ghost" onClick={onSeeAll}>
            See all projects
          </Button>
        }
      />
      <ul className="cl-strip">
        {TRENDING.map((post) => {
          const author = getStudent(post.authorId)
          const title = post.project?.title || post.achievement.title
          return (
            <li key={post.id}>
              <button type="button" className="cl-strip__tile" onClick={() => onOpen(post)}>
                <span className={`cl-strip__art cl-media--${post.project ? 'ocean' : 'forest'}`} aria-hidden="true">
                  <Icon name={post.project ? 'code' : 'trophy'} size={30} />
                </span>
                <span className="cl-strip__body">
                  <strong>{title}</strong>
                  <span className="cl-strip__by">
                    <Avatar name={author.name} size={22} /> {author.name}
                  </span>
                  <span className="cl-strip__likes">
                    <Icon name="heart" size={14} /> {formatCount(post.likes)}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
