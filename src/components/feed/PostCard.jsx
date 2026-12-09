import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Badge, Button, Card, DemoBadge, Dropdown, Icon, IconButton, MenuItem, Tag, VerifiedMark } from '../shared'
import PostMedia from './PostMedia'
import CommentThread from './CommentThread'
import { COMMUNITIES, formatAgo, formatCount, formatEventDate, getStudent } from '../../data/demoData'
import useDemo from '../../state/useDemo'

const KIND = {
  project: { label: 'Project', tone: 'blue', icon: 'code' },
  achievement: { label: 'Achievement', tone: 'green', icon: 'trophy' },
  discussion: { label: 'Discussion', tone: 'sky', icon: 'message' },
  event: { label: 'Event', tone: 'amber', icon: 'calendar' },
}

const LONG_TEXT = 230

function ActionButton({ icon, label, pressed, expanded, onClick, ...rest }) {
  return (
    <button
      type="button"
      className={`cl-act ${pressed ? 'is-on' : ''}`.trim()}
      aria-pressed={pressed}
      aria-expanded={expanded}
      onClick={onClick}
      {...rest}
    >
      <Icon name={icon} size={20} />
      <span>{label}</span>
    </button>
  )
}

export default function PostCard({ post }) {
  const { liked, saved, extraComments, toggleLike, toggleSave, hidePost, notify } = useDemo()
  const [expanded, setExpanded] = useState(false)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [interested, setInterested] = useState(false)

  const author = getStudent(post.authorId)
  const isLiked = Boolean(liked[post.id])
  const isSaved = Boolean(saved[post.id])
  const community = post.communityId ? COMMUNITIES.find((item) => item.id === post.communityId) : null
  const kind = KIND[post.kind]

  const mine = extraComments[post.id] || []
  const allComments = [...post.comments, ...mine]
  const commentTotal = post.commentCount + mine.length
  const likeTotal = post.likes + (isLiked ? 1 : 0)

  const isLong = post.text.length > LONG_TEXT
  const text = isLong && !expanded ? `${post.text.slice(0, LONG_TEXT).trimEnd()}…` : post.text

  return (
    <Card as="article" className="cl-post" aria-label={`Post by ${author.name}`}>
      <header className="cl-post__head">
        <Avatar name={author.name} size={48} />
        <div className="cl-post__who">
          <Link to={`/profile/${post.authorId}`} className="cl-post__name">
            {author.name}
            {author.verified && <VerifiedMark size={15} />}
          </Link>
          <span className="cl-post__sub">
            {author.course} · {author.university}
          </span>
          <span className="cl-post__meta">
            <time>{formatAgo(post.minutesAgo)}</time>
            {kind && (
              <Badge tone={kind.tone} icon={kind.icon}>
                {kind.label}
              </Badge>
            )}
            {community && (
              <Link to="/circles" className="cl-post__community">
                in {community.name}
              </Link>
            )}
            {post.isDemoPost && <DemoBadge>Your demo post</DemoBadge>}
          </span>
        </div>

        <Dropdown
          label="Post options"
          trigger={(props) => <IconButton icon="more" label="Post options" {...props} />}
        >
          <MenuItem icon="link" onClick={() => notify('Link copied (demo)')}>Copy link to post</MenuItem>
          <MenuItem icon={isSaved ? 'check' : 'bookmark'} onClick={() => toggleSave(post.id)}>
            {isSaved ? 'Unsave post' : 'Save post'}
          </MenuItem>
          <MenuItem icon="x" danger onClick={() => { hidePost(post.id); notify('Post hidden (demo)') }}>
            Hide this post
          </MenuItem>
        </Dropdown>
      </header>

      <p className="cl-post__text">
        {text}{' '}
        {isLong && (
          <button type="button" className="cl-linkbtn" onClick={() => setExpanded((value) => !value)}>
            {expanded ? 'Show less' : 'See more'}
          </button>
        )}
      </p>

      {post.project && (
        <div className="cl-attach cl-attach--project">
          <span className="cl-attach__tile cl-media--ocean" aria-hidden="true">
            <Icon name="code" size={28} />
          </span>
          <div className="cl-attach__body">
            <strong>{post.project.title}</strong>
            <p>{post.project.summary}</p>
            <div className="cl-attach__tags">
              <Badge tone="blue">{post.project.status}</Badge>
              {post.project.stack.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </div>
          <Button size="sm" variant="secondary" onClick={() => notify('Project page opens in a later phase (demo)')}>
            View project
          </Button>
        </div>
      )}

      {post.achievement && (
        <div className="cl-attach cl-attach--achievement">
          <span className="cl-attach__tile cl-media--forest" aria-hidden="true">
            <Icon name="trophy" size={28} />
          </span>
          <div className="cl-attach__body">
            <strong>{post.achievement.title}</strong>
            <div className="cl-attach__tags">
              <Badge tone="green" icon="check">{post.achievement.badge}</Badge>
            </div>
          </div>
        </div>
      )}

      {post.event && (
        <div className="cl-attach cl-attach--event">
          <span className="cl-attach__date" aria-hidden="true">
            <b>{post.event.dateLabel ? post.event.dateLabel.split(' ')[1] : formatEventDate(post.event.inDays).day}</b>
            <small>{post.event.dateLabel ? post.event.dateLabel.split(' ')[0].toUpperCase() : formatEventDate(post.event.inDays).month}</small>
          </span>
          <div className="cl-attach__body">
            <strong>{post.event.title}</strong>
            <p>{post.event.place || 'Location to be announced'}</p>
          </div>
          <Button
            size="sm"
            variant={interested ? 'success' : 'secondary'}
            icon={interested ? 'check' : 'plus'}
            aria-pressed={interested}
            onClick={() => setInterested((value) => !value)}
          >
            {interested ? 'Interested' : 'I’m interested'}
          </Button>
        </div>
      )}

      {post.media && <PostMedia {...post.media} />}

      {post.tags?.length > 0 && (
        <div className="cl-post__tags">
          {post.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}

      <div className="cl-post__stats">
        <span>
          <Icon name="heart" size={14} /> {formatCount(likeTotal)}
        </span>
        <button type="button" className="cl-linkbtn cl-linkbtn--muted" onClick={() => setCommentsOpen((value) => !value)}>
          {commentTotal} {commentTotal === 1 ? 'comment' : 'comments'}
        </button>
      </div>

      <div className="cl-post__actions" role="group" aria-label="Post actions">
        <ActionButton
          icon="heart"
          label={isLiked ? 'Liked' : 'Like'}
          pressed={isLiked}
          onClick={() => toggleLike(post.id)}
        />
        <ActionButton
          icon="message"
          label="Comment"
          expanded={commentsOpen}
          onClick={() => setCommentsOpen((value) => !value)}
        />
        <Dropdown
          label="Share options"
          align="left"
          trigger={(props) => (
            <button type="button" className="cl-act" {...props}>
              <Icon name="share" size={20} />
              <span>Share</span>
            </button>
          )}
        >
          <MenuItem icon="link" onClick={() => notify('Link copied (demo)')}>Copy link</MenuItem>
          <MenuItem icon="send" onClick={() => notify('Sent to a connection (demo)')}>Send to a connection</MenuItem>
          <MenuItem icon="users" onClick={() => notify('Shared with your campus (demo)')}>Share with my campus</MenuItem>
        </Dropdown>
        <ActionButton
          icon="bookmark"
          label={isSaved ? 'Saved' : 'Save'}
          pressed={isSaved}
          onClick={() => toggleSave(post.id)}
        />
      </div>

      {commentsOpen && (
        <CommentThread
          postId={post.id}
          comments={allComments}
          hiddenCount={Math.max(0, commentTotal - allComments.length)}
        />
      )}
    </Card>
  )
}
