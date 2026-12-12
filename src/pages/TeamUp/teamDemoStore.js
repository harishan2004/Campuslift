// Invites sent to SAMPLE students. Kept for this browser session only; never sent anywhere.
import { useSyncExternalStore } from 'react'

let invites = []
const listeners = new Set()
const subscribe = (cb) => { listeners.add(cb); return () => listeners.delete(cb) }

export function addDemoInvite(invite) {
  invites = [{ ...invite, id: `demo-${invites.length + 1}`, status: 'pending', demo: true }, ...invites]
  listeners.forEach((cb) => cb())
}
export function removeDemoInvite(id) {
  invites = invites.filter((i) => i.id !== id)
  listeners.forEach((cb) => cb())
}
export const useDemoInvites = () => useSyncExternalStore(subscribe, () => invites)
