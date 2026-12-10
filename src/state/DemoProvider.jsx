import { useMemo, useReducer } from 'react'
import { DemoContext } from './demoContext'
import { useToast } from '../components/shared'
import { CONVERSATIONS_START, INITIAL_CONNECTED, INITIAL_INCOMING, INITIAL_PENDING, NOTIFICATIONS, PERSONA, POSTS, PROFILE_START } from '../data/demoData'

// Frontend-only state for the demonstration screens.
// Nothing is saved: a page refresh resets everything.

const initialState = {
  userPosts: [],
  liked: {},
  saved: {},
  hidden: {},
  extraComments: {},
  connections: {
    ...Object.fromEntries(INITIAL_CONNECTED.map((id) => [id, 'connected'])),
    ...Object.fromEntries(INITIAL_PENDING.map((id) => [id, 'pending'])),
  },
  incoming: Object.fromEntries(INITIAL_INCOMING.map((id) => [id, true])),
  profile: PROFILE_START,
  joined: { c1: true },
  savedOpps: {},
  notificationsRead: false,
  readNotifications: {},
  chats: CONVERSATIONS_START,
  rideRequests: {},
  userRides: [],
  nextRideNumber: 1,
  nextPostNumber: 1,
}

function toggle(map, key) {
  const next = { ...map }
  if (next[key]) delete next[key]
  else next[key] = true
  return next
}

function reducer(state, action) {
  switch (action.type) {
    case 'toggleLike':
      return { ...state, liked: toggle(state.liked, action.id) }
    case 'toggleSave':
      return { ...state, saved: toggle(state.saved, action.id) }
    case 'hidePost':
      return { ...state, hidden: { ...state.hidden, [action.id]: true } }
    case 'addPost':
      return {
        ...state,
        userPosts: [{ ...action.post, id: `u${state.nextPostNumber}` }, ...state.userPosts],
        nextPostNumber: state.nextPostNumber + 1,
      }
    case 'addComment': {
      const list = state.extraComments[action.postId] || []
      return {
        ...state,
        extraComments: { ...state.extraComments, [action.postId]: [...list, action.comment] },
      }
    }
    case 'toggleConnect': {
      const current = state.connections[action.id]
      if (current === 'connected') return state // removing connections is not part of this demo
      const next = { ...state.connections }
      if (current === 'pending') delete next[action.id]
      else next[action.id] = 'pending'
      return { ...state, connections: next }
    }
    case 'respondRequest': {
      const incoming = { ...state.incoming }
      delete incoming[action.id]
      const connections = { ...state.connections }
      if (action.accept) connections[action.id] = 'connected'
      return { ...state, incoming, connections }
    }
    case 'updateProfile':
      return { ...state, profile: { ...state.profile, ...action.patch } }
    case 'toggleJoin':
      return { ...state, joined: toggle(state.joined, action.id) }
    case 'toggleOpportunity':
      return { ...state, savedOpps: toggle(state.savedOpps, action.id) }
    case 'markNotificationsRead':
      return { ...state, notificationsRead: true }
    case 'markNotificationRead':
      return { ...state, readNotifications: { ...state.readNotifications, [action.id]: true } }
    case 'startChat':
      if (state.chats[action.id]) return state
      return { ...state, chats: { ...state.chats, [action.id]: { unread: 0, messages: [] } } }
    case 'readChat': {
      const chat = state.chats[action.id]
      if (!chat || chat.unread === 0) return state
      return { ...state, chats: { ...state.chats, [action.id]: { ...chat, unread: 0 } } }
    }
    case 'sendMessage': {
      const chat = state.chats[action.id] || { unread: 0, messages: [] }
      const message = { id: `u${chat.messages.length + 1}`, from: 'me', text: action.text, minutesAgo: 0 }
      return { ...state, chats: { ...state.chats, [action.id]: { ...chat, unread: 0, messages: [...chat.messages, message] } } }
    }
    case 'toggleRide':
      return { ...state, rideRequests: toggle(state.rideRequests, action.id) }
    case 'addRide':
      return {
        ...state,
        userRides: [{ ...action.ride, id: `ur${state.nextRideNumber}`, driverId: 'me', mine: true }, ...state.userRides],
        nextRideNumber: state.nextRideNumber + 1,
      }
    default:
      return state
  }
}

export default function DemoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { toast, showToast } = useToast()

  const value = useMemo(() => {
    const allPosts = [...state.userPosts, ...POSTS].filter((post) => !state.hidden[post.id])

    return {
      ...state,
      allPosts,
      notify: showToast,
      toggleLike: (id) => dispatch({ type: 'toggleLike', id }),
      toggleSave: (id) => dispatch({ type: 'toggleSave', id }),
      hidePost: (id) => dispatch({ type: 'hidePost', id }),
      addPost: (post) => dispatch({ type: 'addPost', post }),
      addComment: (postId, comment) => dispatch({ type: 'addComment', postId, comment }),
      toggleConnect: (id) => dispatch({ type: 'toggleConnect', id }),
      connectionTotal:
        PERSONA.connections +
        Object.values(state.connections).filter((value) => value === 'connected').length -
        INITIAL_CONNECTED.length,
      respondRequest: (id, accept) => dispatch({ type: 'respondRequest', id, accept }),
      updateProfile: (patch) => dispatch({ type: 'updateProfile', patch }),
      toggleJoin: (id) => dispatch({ type: 'toggleJoin', id }),
      toggleOpportunity: (id) => dispatch({ type: 'toggleOpportunity', id }),
      markNotificationsRead: () => dispatch({ type: 'markNotificationsRead' }),
      markNotificationRead: (id) => dispatch({ type: 'markNotificationRead', id }),
      isNotificationRead: (id) => state.notificationsRead || Boolean(state.readNotifications[id]),
      unreadNotifications: state.notificationsRead
        ? 0
        : NOTIFICATIONS.filter((item) => !state.readNotifications[item.id]).length,
      unreadMessages: Object.values(state.chats).reduce((sum, chat) => sum + chat.unread, 0),
      startChat: (id) => dispatch({ type: 'startChat', id }),
      readChat: (id) => dispatch({ type: 'readChat', id }),
      sendMessage: (id, text) => dispatch({ type: 'sendMessage', id, text }),
      toggleRide: (id) => dispatch({ type: 'toggleRide', id }),
      addRide: (ride) => dispatch({ type: 'addRide', ride }),
    }
  }, [state, showToast])

  return (
    <DemoContext.Provider value={value}>
      {children}
      {toast}
    </DemoContext.Provider>
  )
}
