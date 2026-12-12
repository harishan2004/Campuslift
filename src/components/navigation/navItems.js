// Single source of truth for navigation, shared by the top bar and the mobile tab bar.

export const PRIMARY_NAV = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/missions', label: 'Missions', icon: 'target' },
  { to: '/teamup', label: 'TeamUp', icon: 'users' },
  { to: '/opportunities', label: 'Opportunities', icon: 'briefcase' },
  { to: '/journey', label: 'My Journey', icon: 'award' },
]

export const MESSAGES_NAV = { to: '/messages', label: 'Messages', icon: 'message' }

// Everything else lives under "More" so the main bar stays calm.
export const GROW_NAV = [
  { to: '/network', label: 'My Network', icon: 'users' },
  { to: '/circles', label: 'Communities', icon: 'circles' },
  { to: '/discover', label: 'Discover', icon: 'compass' },
  { to: '/rides', label: 'Campus Rides', icon: 'car' },
  { to: '/feed', label: 'Campus Feed', icon: 'message' },
  { to: '/skills', label: 'Skill Builder', icon: 'book' },
  { to: '/career', label: 'CareerAI', icon: 'sparkle' },
  { to: '/scholarships', label: 'Scholarships', icon: 'cap' },
  { to: '/mentors', label: 'Mentors', icon: 'user' },
]

// The five tabs shown at the bottom of the screen on phones and tablets.
export const TAB_NAV = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/missions', label: 'Missions', icon: 'target' },
  { to: '/teamup', label: 'TeamUp', icon: 'users' },
  { to: '/opportunities', label: 'Jobs', icon: 'briefcase' },
]

export function getDisplayName(user) {
  if (!user) return null
  return user.user_metadata?.full_name || user.email?.split('@')[0] || 'Student'
}
