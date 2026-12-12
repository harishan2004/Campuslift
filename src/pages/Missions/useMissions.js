import { useEffect, useState } from 'react'
import { DEMO_MISSIONS } from '../../data/missions'
import { fetchMission, fetchMissions } from '../../lib/api/missions'

// Live missions when available; otherwise clearly labelled demo missions.
export function useMissionList() {
  const [state, setState] = useState({ loading: true, missions: [], demo: false, failed: false })
  useEffect(() => {
    let live = true
    fetchMissions().then(({ data, error }) => {
      if (!live) return
      if (error || !data || data.length === 0) setState({ loading: false, missions: DEMO_MISSIONS, demo: true, failed: Boolean(error) })
      else setState({ loading: false, missions: data, demo: false, failed: false })
    })
    return () => { live = false }
  }, [])
  return state
}

export function useMission(id) {
  const [state, setState] = useState({ loading: true, mission: null })
  useEffect(() => {
    let live = true
    const demo = DEMO_MISSIONS.find((m) => m.id === id)
    if (demo) { Promise.resolve().then(() => live && setState({ loading: false, mission: demo })); return () => { live = false } }
    fetchMission(id).then(({ data }) => live && setState({ loading: false, mission: data }))
    return () => { live = false }
  }, [id])
  return state
}
