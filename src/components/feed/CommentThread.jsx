import { useState } from 'react'
import { Avatar, IconButton } from '../shared'
import { PERSONA, formatAgo, getStudent } from '../../data/demoData'
import useDemo from '../../state/useDemo'

// Comments under a post. New comments live in local state only.
export default function CommentThread({ postId, comments, hiddenCount = 0 }) {
  const { addComment } = useDemo()
  const [draft, setDraft] = useState('')

  function submit(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    addComment(postId, { id: `${postId}-mine-${comments.length}`, authorId: PERSONA.id, text, minutesAgo: 0 })
    setDraft('')
  }

  return (
    <div className="cl-comments">
      {hiddenCount > 0 && (
        <p className="cl-comments__note">
          Showing sample replies. {hiddenCount} more {hiddenCount === 1 ? 'reply is' : 'replies are'} not included in this demo.
        </p>
      )}
      <ul className="cl-comments__list">
        {comments.map((comment) => {
          const author = getStudent(comment.authorId)
          return (
            <li key={comment.id} className="cl-comment">
              <Avatar name={author.name} size={34} />
              <div className="cl-comment__bubble">
                <strong>{author.name}</strong>
                <p>{comment.text}</p>
                <small>{formatAgo(comment.minutesAgo)}</small>
              </div>
            </li>
          )
        })}
      </ul>
      <form className="cl-comments__form" onSubmit={submit}>
        <Avatar name={PERSONA.name} size={34} />
        <input
          className="cl-input"
          aria-label="Write a comment"
          placeholder="Write a comment…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <IconButton icon="send" label="Post comment" type="submit" disabled={!draft.trim()} />
      </form>
    </div>
  )
}
