// Data layer for Campus Missions. Every call returns { data, error } and never throws,
// so pages can fall back to clearly labelled demo content when the backend is not ready.
import { supabase } from '../supabase'

// Give up after a few seconds so an unreachable backend falls back to demo content quickly.
const TIMEOUT_MS = 4000

const safe = async (fn) => {
  let timer
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve({ data: null, error: { message: 'The server took too long to respond.' } }), TIMEOUT_MS)
  })
  try {
    const result = await Promise.race([Promise.resolve(fn()), timeout])
    return { data: result.data ?? null, error: result.error ?? null }
  } catch (error) {
    return { data: null, error }
  } finally {
    clearTimeout(timer)
  }
}

// Convert a database row into the shape the UI uses.
export function fromRow(row) {
  return {
    id: row.id,
    title: row.title,
    org: row.organisations?.name || 'Organisation',
    orgId: row.org_id,
    verified: Boolean(row.organisations?.verified),
    category: row.category,
    difficulty: row.difficulty,
    summary: row.summary,
    problem: row.problem,
    objectives: row.objectives,
    requirements: row.requirements,
    eligibility: row.eligibility,
    deliverables: row.deliverables,
    evaluation: row.evaluation,
    skills: row.skills || [],
    deadline: row.deadline,
    status: row.status,
    sponsored: row.sponsored,
    demo: false,
  }
}

const SELECT = '*, organisations(name, verified)'

export async function fetchMissions() {
  const res = await safe(() => supabase.from('missions').select(SELECT).in('status', ['open', 'closed']).order('deadline'))
  return { ...res, data: res.data?.map(fromRow) ?? null }
}

export async function fetchMission(id) {
  const res = await safe(() => supabase.from('missions').select(SELECT).eq('id', id).maybeSingle())
  return { ...res, data: res.data ? fromRow(res.data) : null }
}

export async function fetchParticipantCount(id) {
  const res = await safe(() => supabase.rpc('mission_participant_count', { mid: id }))
  return res.data ?? null
}

export const fetchMyParticipation = (userId, missionId) =>
  safe(() => supabase.from('mission_participants').select('*').eq('mission_id', missionId).eq('user_id', userId).maybeSingle())

export const fetchMyParticipations = (userId) =>
  safe(() => supabase.from('mission_participants').select('*, missions(id, title, deadline, status)').eq('user_id', userId).order('joined_at', { ascending: false }))

export const joinMission = (userId, missionId) =>
  safe(() => supabase.from('mission_participants').insert({ mission_id: missionId, user_id: userId }).select().single())

export const submitWork = (userId, missionId, { url, note }) =>
  safe(() => supabase.from('mission_participants')
    .update({ status: 'submitted', submission_url: url, submission_note: note || null, submitted_at: new Date().toISOString() })
    .eq('mission_id', missionId).eq('user_id', userId).select().single())

export const withdrawFromMission = (userId, missionId) =>
  safe(() => supabase.from('mission_participants').update({ status: 'withdrawn' }).eq('mission_id', missionId).eq('user_id', userId))

// ---------- organisations and posting ----------
export const fetchMyOrg = (userId) =>
  safe(() => supabase.from('organisations').select('*').eq('owner_id', userId).order('created_at').limit(1).maybeSingle())

export const createOrg = (userId, { name, website, description }) =>
  safe(() => supabase.from('organisations').insert({ owner_id: userId, name, website: website || null, description: description || null }).select().single())

export const createMission = (orgId, fields) =>
  safe(() => supabase.from('missions').insert({ org_id: orgId, ...fields }).select().single())

export const fetchOrgMissions = (orgId) =>
  safe(() => supabase.from('missions').select('*').eq('org_id', orgId).order('created_at', { ascending: false }))

export async function fetchSubmissions(missionId) {
  const res = await safe(() => supabase.from('mission_participants').select('*').eq('mission_id', missionId).neq('status', 'withdrawn'))
  if (!res.data?.length) return res
  const ids = res.data.map((p) => p.user_id)
  const profiles = await safe(() => supabase.from('profiles').select('id, display_name, university').in('id', ids))
  const byId = Object.fromEntries((profiles.data || []).map((p) => [p.id, p]))
  return { ...res, data: res.data.map((p) => ({ ...p, profile: byId[p.user_id] || null })) }
}

// ---------- moderation (admins only; enforced by row level security) ----------
export async function fetchIsAdmin() {
  const res = await safe(() => supabase.rpc('is_admin'))
  return res.data === true
}

export async function fetchPendingMissions() {
  const res = await safe(() => supabase.from('missions').select(SELECT).eq('status', 'pending').order('created_at'))
  return { ...res, data: res.data?.map(fromRow) ?? null }
}

export const setMissionStatus = (id, status) => safe(() => supabase.from('missions').update({ status }).eq('id', id))
export const setOrgVerified = (orgId, verified) => safe(() => supabase.from('organisations').update({ verified }).eq('id', orgId))
