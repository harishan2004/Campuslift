import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Avatar, Button, DemoNote, EmptyState, Icon, SearchInput } from '../../components/shared'
import useDemo from '../../state/useDemo'
import { STUDENTS, formatAgo, getStudent } from '../../data/demoData'
import '../Social/Social.css'
import './Messages.css'

export default function MessagesPage() {
  const { chats, connections, sendMessage, readChat, startChat, notify } = useDemo()
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState('')
  const endRef = useRef(null)

  const threads = useMemo(
    () =>
      Object.entries(chats)
        .map(([id, chat]) => {
          const last = chat.messages[chat.messages.length - 1]
          return { id, student: getStudent(id), unread: chat.unread, last, messages: chat.messages }
        })
        .filter((t) => t.student)
        .sort((a, b) => (a.last?.minutesAgo ?? 0) - (b.last?.minutesAgo ?? 0)),
    [chats],
  )

  const selected = params.get('c')
  const activeId = threads.some((t) => t.id === selected) ? selected : threads[0]?.id
  const active = threads.find((t) => t.id === activeId)

  useEffect(() => {
    // The thread is visible when chosen explicitly, or always on wide screens.
    const threadVisible = Boolean(selected) || window.matchMedia('(min-width: 861px)').matches
    if (activeId && threadVisible) readChat(activeId)
  }, [activeId, selected, readChat])
  const visible = threads.filter((t) => t.student.name.toLowerCase().includes(search.trim().toLowerCase()))
  const startable = STUDENTS.filter((s) => connections[s.id] === 'connected' && !chats[s.id])

  function open(id) {
    setParams({ c: id })
  }

  function submit(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || !active) return
    sendMessage(active.id, text)
    setDraft('')
    requestAnimationFrame(() => endRef.current?.scrollIntoView({ block: 'end' }))
  }

  return (
    <div className="cl-page">
      <div className="cl-page__head">
        <div>
          <h1 className="cl-page__title">Messages</h1>
          <p className="cl-page__sub">Chat with students you are connected to.</p>
        </div>
      </div>
      <DemoNote>Demo chat: messages stay in this browser tab and are not sent to anyone.</DemoNote>

      <div className={`cl-chat ${selected ? 'has-selection' : ''}`.trim()}>
        <section className="cl-chat__list" aria-label="Conversations">
          <div className="cl-chat__search">
            <SearchInput label="Search conversations" placeholder="Search messages" value={search} onChange={setSearch} />
          </div>
          <ul>
            {visible.map((t) => (
              <li key={t.id}>
                <button type="button" className={`cl-chat__row ${t.id === activeId ? 'is-active' : ''}`.trim()} aria-current={t.id === activeId ? 'true' : undefined} onClick={() => open(t.id)}>
                  <Avatar name={t.student.name} size={44} />
                  <span className="cl-chat__rowtext">
                    <strong>{t.student.name}</strong>
                    <small>{t.last ? `${t.last.from === 'me' ? 'You: ' : ''}${t.last.text}` : 'Say hello'}</small>
                  </span>
                  <span className="cl-chat__rowmeta">
                    {t.last && <time>{formatAgo(t.last.minutesAgo)}</time>}
                    {t.unread > 0 && t.id !== activeId && <span className="cl-chat__unread" aria-label={`${t.unread} unread`}>{t.unread}</span>}
                  </span>
                </button>
              </li>
            ))}
            {visible.length === 0 && <li className="cl-muted cl-chat__none">No conversations match.</li>}
          </ul>
          {startable.length > 0 && (
            <div className="cl-chat__start">
              <p className="cl-muted">Start a new chat</p>
              <div className="cl-chat__chips">
                {startable.map((s) => (
                  <Button key={s.id} size="sm" variant="secondary" onClick={() => { startChat(s.id); setParams({ c: s.id }) }}>{s.name.split(' ')[0]}</Button>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="cl-chat__thread" aria-label="Conversation">
          {active ? (
            <>
              <header className="cl-chat__head">
                <button type="button" className="cl-chat__back" aria-label="Back to conversations" onClick={() => setParams({})}>
                  <Icon name="chevron-left" size={20} />
                </button>
                <Avatar name={active.student.name} size={40} />
                <div>
                  <Link to={`/profile/${active.id}`} className="cl-chat__name">{active.student.name}</Link>
                  <small className="cl-muted">{active.student.headline}</small>
                </div>
              </header>
              <ol className="cl-chat__messages" aria-live="polite">
                {active.messages.length === 0 && <li className="cl-muted cl-chat__none">No messages yet. Say hello!</li>}
                {active.messages.map((m) => (
                  <li key={m.id} className={`cl-bubble ${m.from === 'me' ? 'is-me' : ''}`.trim()}>
                    <p>{m.text}</p>
                    <time>{formatAgo(m.minutesAgo)}{m.minutesAgo >= 1 ? ' ago' : ''}</time>
                  </li>
                ))}
                <li ref={endRef} aria-hidden="true" />
              </ol>
              <form className="cl-chat__form" onSubmit={submit}>
                <label className="cl-visually-hidden" htmlFor="chat-input">Write a message</label>
                <input id="chat-input" className="cl-input" value={draft} maxLength={500} placeholder="Write a message…" autoComplete="off" onChange={(e) => setDraft(e.target.value)} />
                <Button type="submit" icon="send" disabled={!draft.trim()} aria-label="Send message">Send</Button>
              </form>
            </>
          ) : (
            <EmptyState icon="message" title="No conversations yet" text="Connect with students, then start a chat from their profile." action={<Button to="/network" variant="secondary" size="sm" onClick={() => notify('Find people in My Network')}>Find people</Button>} />
          )}
        </section>
      </div>
    </div>
  )
}
