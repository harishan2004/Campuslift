import { useState } from 'react'
import { Avatar, Button, Card, Field, Icon, Modal } from '../shared'
import { MEDIA_THEMES } from './mediaThemes'
import { PERSONA } from '../../data/demoData'
import useDemo from '../../state/useDemo'

const TYPES = {
  post: { title: 'Create a post', label: 'Write a post', icon: 'edit', prompt: 'What do you want to share?' },
  photo: { title: 'Add a photo', label: 'Add a photo', icon: 'image', prompt: 'Say something about this photo' },
  project: { title: 'Share a project', label: 'Share a project', icon: 'code', prompt: 'What did you build and what did you learn?' },
  achievement: { title: 'Share an achievement', label: 'Share an achievement', icon: 'trophy', prompt: 'Tell your campus about it' },
  event: { title: 'Share an event', label: 'Share an event', icon: 'calendar', prompt: 'What should people know about this event?' },
}

const BADGES = ['Hackathon', 'Competition', 'Research', 'Certification', 'Award', 'Sports']

const EMPTY = { text: '', title: '', stack: '', badge: BADGES[0], theme: MEDIA_THEMES[0], caption: '', date: '', place: '' }

export default function PostComposer({ onPosted }) {
  const { addPost, notify } = useDemo()
  const [type, setType] = useState(null)
  const [form, setForm] = useState(EMPTY)

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))
  const close = () => setType(null)

  const needsTitle = ['project', 'achievement', 'event'].includes(type)
  const valid = form.text.trim() && (!needsTitle || form.title.trim())

  function submit() {
    const base = {
      authorId: PERSONA.id,
      minutesAgo: 0,
      text: form.text.trim(),
      tags: [],
      likes: 0,
      commentCount: 0,
      comments: [],
      isDemoPost: true,
      kind: 'update',
    }

    if (type === 'photo') {
      base.media = { theme: form.theme, icon: 'image', caption: form.caption.trim() || 'Sample image' }
    }
    if (type === 'project') {
      const stack = form.stack.split(',').map((item) => item.trim()).filter(Boolean)
      base.kind = 'project'
      base.project = { title: form.title.trim(), summary: form.text.trim().slice(0, 140), stack, status: 'Sample' }
      base.tags = stack
    }
    if (type === 'achievement') {
      base.kind = 'achievement'
      base.achievement = { title: form.title.trim(), badge: form.badge }
    }
    if (type === 'event') {
      base.kind = 'event'
      const date = form.date ? new Date(`${form.date}T00:00`) : null
      base.event = {
        title: form.title.trim(),
        place: form.place.trim(),
        inDays: 7,
        dateLabel: date ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : undefined,
      }
    }

    addPost(base)
    notify('Posted to your feed (demo, not saved)')
    setForm(EMPTY)
    close()
    onPosted?.()
  }

  const config = type ? TYPES[type] : null

  return (
    <Card className="cl-composer" aria-label="Create a post">
      <div className="cl-composer__top">
        <Avatar name={PERSONA.name} size={48} />
        <button type="button" className="cl-composer__prompt" onClick={() => setType('post')}>
          Share something with your campus community...
        </button>
      </div>

      <div className="cl-composer__actions">
        {Object.entries(TYPES).map(([key, item]) => (
          <button key={key} type="button" className="cl-composer__action" onClick={() => setType(key)}>
            <Icon name={item.icon} size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <Modal
        open={Boolean(type)}
        onClose={close}
        title={config?.title || ''}
        footer={
          <>
            <Button variant="ghost" onClick={close}>Cancel</Button>
            <Button icon="send" disabled={!valid} onClick={submit}>Post</Button>
          </>
        }
      >
        <div className="cl-composer__form">
          <p className="cl-composer__demo">
            <Icon name="info" size={16} /> Demo only: your post appears in this feed until you refresh the page. It is not saved or sent to anyone.
          </p>

          {needsTitle && (
            <Field
              label={type === 'project' ? 'Project title' : type === 'event' ? 'Event name' : 'Achievement'}
              placeholder={type === 'project' ? 'Smart campus bus tracker' : type === 'event' ? 'Open mic night' : 'First place at the design sprint'}
              value={form.title}
              onChange={set('title')}
            />
          )}

          <Field
            as="textarea"
            label={config?.prompt || ''}
            placeholder="Write here…"
            value={form.text}
            onChange={set('text')}
          />

          {type === 'photo' && (
            <>
              <Field as="select" label="Sample image style" value={form.theme} onChange={set('theme')}>
                {MEDIA_THEMES.map((theme) => (
                  <option key={theme} value={theme}>{theme[0].toUpperCase() + theme.slice(1)}</option>
                ))}
              </Field>
              <Field label="Photo caption" placeholder="Optional" value={form.caption} onChange={set('caption')} hint="Real photo uploads are not part of this demo, so a styled placeholder is used." />
            </>
          )}

          {type === 'project' && (
            <Field label="Skills used" placeholder="React, Figma, Python" value={form.stack} onChange={set('stack')} hint="Separate skills with commas." />
          )}

          {type === 'achievement' && (
            <Field as="select" label="Category" value={form.badge} onChange={set('badge')}>
              {BADGES.map((badge) => (
                <option key={badge}>{badge}</option>
              ))}
            </Field>
          )}

          {type === 'event' && (
            <>
              <Field type="date" label="Date" value={form.date} onChange={set('date')} />
              <Field label="Place" placeholder="Student Centre, Room 3" value={form.place} onChange={set('place')} />
            </>
          )}
        </div>
      </Modal>
    </Card>
  )
}
