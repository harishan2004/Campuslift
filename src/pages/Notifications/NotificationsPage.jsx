import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Badge, Button, Card, CardHeader, DemoNote, EmptyState, Icon, Tabs } from '../../components/shared'
import useDemo from '../../state/useDemo'
import { NOTIFICATIONS, formatAgo, getStudent } from '../../data/demoData'
import '../Social/Social.css'

const TYPES = {
  connection: { icon: 'users', label: 'Connections' },
  like: { icon: 'heart', label: 'Likes' },
  comment: { icon: 'message', label: 'Comments' },
  community: { icon: 'circles', label: 'Circles' },
  opportunity: { icon: 'briefcase', label: 'Opportunities' },
  campus: { icon: 'calendar', label: 'Campus' },
}

export default function NotificationsPage() {
  const { markNotificationsRead, markNotificationRead, isNotificationRead, unreadNotifications } = useDemo()
  const [tab, setTab] = useState('all')

  const list = tab === 'unread' ? NOTIFICATIONS.filter((n) => !isNotificationRead(n.id)) : NOTIFICATIONS
  const tabs = [
    { id: 'all', label: 'All', count: NOTIFICATIONS.length },
    { id: 'unread', label: 'Unread', count: unreadNotifications },
  ]
  const counts = Object.entries(TYPES).map(([key, meta]) => ({ ...meta, key, total: NOTIFICATIONS.filter((n) => n.type === key).length }))

  return (
    <div className="cl-page">
      <div className="cl-page__head">
        <div>
          <h1 className="cl-page__title">Notifications</h1>
          <p className="cl-page__sub">Stay up to date with your network and campus.</p>
        </div>
        <Button variant="secondary" icon="check" disabled={unreadNotifications === 0} onClick={markNotificationsRead}>Mark all as read</Button>
      </div>
      <DemoNote>These notifications are fictional samples. Read status resets when you refresh.</DemoNote>

      <div className="cl-split">
        <Card>
          <Tabs id="notif" label="Notification filter" tabs={tabs} value={tab} onChange={setTab} />
          {list.length === 0 ? (
            <EmptyState icon="bell" title="You are all caught up" text="No unread notifications right now." />
          ) : (
            <ul className="cl-notifpage" aria-live="polite">
              {list.map((item) => {
                const actor = item.actorId ? getStudent(item.actorId) : null
                const read = isNotificationRead(item.id)
                return (
                  <li key={item.id} className={`cl-notifpage__item ${read ? '' : 'is-unread'}`.trim()}>
                    <Link to={item.to} className="cl-notifpage__link" onClick={() => markNotificationRead(item.id)}>
                      {actor ? <Avatar name={actor.name} size={44} /> : (
                        <span className="cl-notify-icon cl-notify-icon--lg"><Icon name={TYPES[item.type].icon} size={20} /></span>
                      )}
                      <span className="cl-notifpage__text">
                        {item.text}
                        <small>{formatAgo(item.minutesAgo)} ago · {TYPES[item.type].label}</small>
                      </span>
                    </Link>
                    {!read && (
                      <button type="button" className="cl-notifpage__mark" aria-label="Mark as read" onClick={() => markNotificationRead(item.id)}>
                        <span className="cl-notifpage__dot" aria-hidden="true" />
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </Card>

        <aside className="cl-split__side" aria-label="Summary">
          <Card>
            <CardHeader title="By type" as="h2" />
            <ul className="cl-typelist">
              {counts.map((c) => (
                <li key={c.key}><Icon name={c.icon} size={18} /><span>{c.label}</span><Badge tone="blue">{c.total}</Badge></li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  )
}
