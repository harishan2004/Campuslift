import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Icon, Modal } from '../shared'
import { GROW_NAV, TAB_NAV, getDisplayName } from './navItems'

const MORE_LINKS = [
  { to: '/discover', label: 'Discover', icon: 'compass' },
  { to: '/rides', label: 'Campus Rides', icon: 'car' },
  { to: '/messages', label: 'Messages', icon: 'message' },
  { to: '/notifications', label: 'Notifications', icon: 'bell' },
  ...GROW_NAV,
  { to: '/profile', label: 'My Profile', icon: 'user' },
]

// Bottom tab bar for phones and tablets. "More" opens the rest of the navigation.
export default function MobileTabBar({ user, onLogout }) {
  const [moreOpen, setMoreOpen] = useState(false)
  const name = getDisplayName(user)

  return (
    <>
      <nav className="cl-tabbar" aria-label="Primary">
        {TAB_NAV.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className="cl-tab-link">
            <Icon name={item.icon} size={22} />
            <span>{item.label}</span>
          </NavLink>
        ))}
        <button
          type="button"
          className="cl-tab-link"
          aria-haspopup="dialog"
          onClick={() => setMoreOpen(true)}
        >
          <Icon name="menu" size={22} />
          <span>More</span>
        </button>
      </nav>

      <Modal open={moreOpen} onClose={() => setMoreOpen(false)} title="More" width={480}>
        <ul className="cl-more-list">
          {MORE_LINKS.map((item) => (
            <li key={item.to}>
              <Link to={item.to} onClick={() => setMoreOpen(false)}>
                <Icon name={item.icon} size={20} />
                {item.label}
                <Icon name="chevron-right" size={18} className="cl-more-chevron" />
              </Link>
            </li>
          ))}
          <li>
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMoreOpen(false)
                  onLogout()
                }}
              >
                <Icon name="logout" size={20} />
                Sign out {name ? `(${name})` : ''}
              </button>
            ) : (
              <Link to="/login" onClick={() => setMoreOpen(false)}>
                <Icon name="user" size={20} />
                Log in or join CampusLift
                <Icon name="chevron-right" size={18} className="cl-more-chevron" />
              </Link>
            )}
          </li>
        </ul>
      </Modal>
    </>
  )
}
