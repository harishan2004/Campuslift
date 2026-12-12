// Data layer for TeamUp (student profiles and collaboration requests).
import { supabase } from '../supabase'
import { safe } from './safe'

const PUBLIC_FIELDS = 'id, display_name, university, country, field_of_study, study_level, bio, skills, interests, looking_for_team'

export const fetchProfiles = (userId) =>
  safe(() => supabase.from('profiles').select(PUBLIC_FIELDS).neq('id', userId).not('display_name', 'is', null).limit(200))

export const fetchMyProfile = (userId) =>
  safe(() => supabase.from('profiles').select(PUBLIC_FIELDS).eq('id', userId).maybeSingle())

export const saveMyProfile = (userId, fields) =>
  safe(() => supabase.from('profiles').upsert({ id: userId, ...fields }, { onConflict: 'id' }).select(PUBLIC_FIELDS).single())

export const sendRequest = (fromUser, toUser, message) =>
  safe(() => supabase.from('team_requests').insert({ from_user: fromUser, to_user: toUser, message: message || null }).select().single())

export async function fetchRequests(userId) {
  const res = await safe(() => supabase.from('team_requests').select('*').or(`from_user.eq.${userId},to_user.eq.${userId}`).order('created_at', { ascending: false }))
  if (!res.data?.length) return res
  const ids = [...new Set(res.data.flatMap((r) => [r.from_user, r.to_user]).filter((id) => id !== userId))]
  const profiles = await safe(() => supabase.from('profiles').select('id, display_name, university').in('id', ids))
  const byId = Object.fromEntries((profiles.data || []).map((p) => [p.id, p]))
  return { ...res, data: res.data.map((r) => ({ ...r, other: byId[r.from_user === userId ? r.to_user : r.from_user] || null })) }
}

export const respondToRequest = (id, status) => safe(() => supabase.from('team_requests').update({ status }).eq('id', id))
export const withdrawRequest = (id) => safe(() => supabase.from('team_requests').delete().eq('id', id))
