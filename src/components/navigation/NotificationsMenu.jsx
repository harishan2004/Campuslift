import { Link } from 'react-router-dom'
import { Avatar, Button, Dropdown, Icon, IconButton } from '../shared'
import { NOTIFICATIONS, formatAgo, getStudent } from '../../data/demoData'
import useDemo from '../../state/useDemo'

const TYPE_ICON = {
  connection: 'users',
  like: 'heart',
  comment: 'message',
  community: 'circles',
  opportunity: 'briefcase',
  campus: 'calendar',
}

// Bell button with a dropdown of demonstration notifications.
export default function NotificationsMenu() {
  const { markNotificationsRead, markNotificationRead, isNotificationRead, unreadNotifications: unread } = useDemo()

  return (
    <Dropdown
      panel
      label="Notifications"
      menuClassName="cl-notify-panel"
      trigger={(props) => (
        <IconButton
          icon="bell"
          label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
          badge={unread}
          {...props}
        />
      )}
    >
      {({ close }) => (
        <>
          <div className="cl-notify-head">
            <strong>Notifications</strong>
            <Button variant="ghost" size="sm" onClick={markNotificationsRead} disabled={unread === 0}>
              Mark all as read
            </Button>
          </div>
          <ul className="cl-notify-list">
            {NOTIFICATIONS.slice(0, 5).map((item) => {
              const actor = item.actorId ? getStudent(item.actorId) : null
              return (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    className={`cl-notify-item ${isNotificationRead(item.id) ? '' : 'is-unread'}`.trim()}
                    onClick={() => { markNotificationRead(item.id); close(false) }}
                  >
                    {actor ? (
                      <Avatar name={actor.name} size={38} />
                    ) : (
                      <span className="cl-notify-icon">
                        <Icon name={TYPE_ICON[item.type]} size={18} />
                      </span>
                    )}
                    <span className="cl-notify-text">
                      {item.text}
                      <small>{formatAgo(item.minutesAgo)} ago · demo</small>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <Link to="/notifications" className="cl-notify-foot" onClick={() => close(false)}>
            See all notifications
          </Link>
        </>
      )}
    </Dropdown>
  )
}
