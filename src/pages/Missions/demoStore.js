// Remembers joins and submissions made on DEMO missions for this browser session only.
import { useSyncExternalStore } from 'react'

let state = {}
const listeners = new Set()
const subscribe = (cb) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function setDemoParticipation(id, value) {
  state = { ...state, [id]: value }
  listeners.forEach((cb) => cb())
}
export const useDemoParticipations = () => useSyncExternalStore(subscribe, () => state)
