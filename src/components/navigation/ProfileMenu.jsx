import { Avatar, Dropdown, Icon, MenuDivider, MenuItem } from '../shared'
import { PERSONA } from '../../data/demoData'
import { getDisplayName } from './navItems'

// Avatar button with account menu. Guests see the demo student plus login links.
export default function ProfileMenu({ user, onLogout }) {
  const name = getDisplayName(user) || PERSONA.name

  return (
    <Dropdown
      label="Account menu"
      trigger={(props) => (
        <button type="button" className="cl-avatar-btn" aria-label={`Account menu for ${name}`} {...props}>
          <Avatar name={name} size={34} />
          <Icon name="chevron-down" size={16} />
        </button>
      )}
    >
      <div className="cl-account-head">
        <Avatar name={name} size={44} />
        <div>
          <strong>{name}</strong>
          <small>{user ? 'Signed in' : 'Demo student profile'}</small>
        </div>
      </div>
      <MenuItem icon="user" to="/profile">View profile</MenuItem>
      <MenuItem icon="users" to="/network">My Network</MenuItem>
      <MenuItem icon="circles" to="/circles">My Communities</MenuItem>
      <MenuDivider />
      {user ? (
        <MenuItem icon="logout" danger onClick={onLogout}>
          Sign out
        </MenuItem>
      ) : (
        <>
          <MenuItem icon="user" to="/login">Log in</MenuItem>
          <MenuItem icon="plus" to="/register">Join CampusLift</MenuItem>
        </>
      )}
    </Dropdown>
  )
}
