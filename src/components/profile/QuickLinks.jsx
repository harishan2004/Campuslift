import { Link } from 'react-router-dom'
import { Card, Icon } from '../shared'
import useDemo from '../../state/useDemo'

// Shortcut list in the left sidebar. "Saved Posts" opens a dialog on the home page.
export default function QuickLinks({ onOpenSaved }) {
  const { saved } = useDemo()
  const savedCount = Object.keys(saved).length

  const links = [
    { to: '/profile', icon: 'user', label: 'My Profile' },
    { to: '/network', icon: 'users', label: 'My Network' },
    { to: '/circles', icon: 'circles', label: 'My Communities' },
    { icon: 'bookmark', label: 'Saved Posts', count: savedCount, onClick: onOpenSaved },
    { to: '/skills', icon: 'book', label: 'My Skills' },
    { to: '/profile#projects', icon: 'code', label: 'My Projects' },
    { to: '/opportunities', icon: 'briefcase', label: 'My Opportunities' },
  ]

  return (
    <Card as="nav" aria-label="Quick links" className="cl-quicklinks">
      <ul>
        {links.map((item) => (
          <li key={item.label}>
            {item.to ? (
              <Link to={item.to}>
                <Icon name={item.icon} size={18} />
                {item.label}
              </Link>
            ) : (
              <button type="button" onClick={item.onClick}>
                <Icon name={item.icon} size={18} />
                {item.label}
                {item.count > 0 && <span className="cl-count">{item.count}</span>}
              </button>
            )}
          </li>
        ))}
      </ul>
    </Card>
  )
}
