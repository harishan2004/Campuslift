import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Dropdown, Icon, IconButton, MenuItem, SearchInput } from '../shared'
import useDemo from '../../state/useDemo'
import Logo from './Logo'
import NotificationsMenu from './NotificationsMenu'
import ProfileMenu from './ProfileMenu'
import { GROW_NAV, MESSAGES_NAV, PRIMARY_NAV } from './navItems'

function NavItem({ item, badge }) {
  return (
    <NavLink to={item.to} end={item.end} className="cl-nav-link" title={item.label}>
      <span className="cl-nav-icon">
        <Icon name={item.icon} size={22} />
        {badge > 0 && <span className="cl-nav-dot" aria-label={`${badge} unread`}>{badge}</span>}
      </span>
      <span className="cl-nav-label">{item.label}</span>
    </NavLink>
  )
}

// Sticky top bar. Full navigation on desktop; on phones and tablets it becomes a
// compact header (logo, search, messages, notifications, account) with a bottom tab bar.
export default function TopNav({ user, onLogout }) {
  const navigate = useNavigate()
  const { unreadMessages } = useDemo()
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)

  function submitSearch(event) {
    event.preventDefault()
    const term = query.trim()
    navigate(term ? `/discover?q=${encodeURIComponent(term)}` : '/discover')
    setSearchOpen(false)
  }

  return (
    <header className="cl-topnav">
      <div className="cl-topnav__inner">
        <Logo />

        <form className="cl-topnav__search" onSubmit={submitSearch}>
          <SearchInput
            label="Search CampusLift"
            placeholder="Search CampusLift"
            value={query}
            onChange={setQuery}
          />
        </form>

        <nav className="cl-topnav__links" aria-label="Main navigation">
          {PRIMARY_NAV.map((item) => (
            <NavItem key={item.to} item={item} />
          ))}
          <NavItem item={MESSAGES_NAV} badge={unreadMessages} />
        </nav>

        <div className="cl-topnav__actions">
          <IconButton
            icon="search"
            label="Search"
            className="cl-only-compact"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((value) => !value)}
          />
          <NavLink to="/messages" className="cl-icon-btn cl-only-compact" aria-label={unreadMessages ? `Messages, ${unreadMessages} unread` : 'Messages'}>
            <Icon name="message" size={20} />
            {unreadMessages > 0 && <span className="cl-icon-btn__badge" aria-hidden="true">{unreadMessages}</span>}
          </NavLink>
          <NotificationsMenu />

          <Dropdown
            label="Grow tools"
            className="cl-only-wide"
            trigger={(props) => (
              <button type="button" className="cl-grow-btn" {...props}>
                <Icon name="sparkle" size={18} />
                Grow
                <Icon name="chevron-down" size={16} />
              </button>
            )}
          >
            {GROW_NAV.map((item) => (
              <MenuItem key={item.to} icon={item.icon} to={item.to}>
                {item.label}
              </MenuItem>
            ))}
          </Dropdown>

          <ProfileMenu user={user} onLogout={onLogout} />
        </div>
      </div>

      {searchOpen && (
        <form className="cl-topnav__searchrow cl-only-compact" onSubmit={submitSearch}>
          <SearchInput
            label="Search CampusLift"
            placeholder="Search CampusLift"
            value={query}
            onChange={setQuery}
            autoFocus
          />
        </form>
      )}
    </header>
  )
}
