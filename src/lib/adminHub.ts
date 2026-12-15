/**
 * The Owner Hub's numbers inside /admin (ADMIN-HUB-1214): one read, public.owner_stats_hub(), owner only, counts only.
 * Its queries are owner-numbers/numbers.py's own (the Hub page), with /admin's list of test accounts. Fixed windows as on
 * the Hub: since launch (Tue Dec 8) or the last 14 days, real players only; the range and the test switch do not apply.
 */
import { adminClient } from './adminStats'

const n = Number
export type HubFunnelDay = {
  day: string
  new: number
  opened: number
  setup: number
  tried: number
  searched: number
  room: number
  game: number
  back: number
  tut_try: number
  tut_pass: number
  /** Tried (search, lobby or join) and never had a game; the stop_* four add up to it (FIRST-GAME-LEAK-1214). */
  tried_no_game: number
  searched_no_game: number
  room_no_game: number
  stop_search: number
  stop_alone: number
  stop_pair: number
  stop_other: number
}
export type HubRet = {
  today: string
  active14: number
  multi_day14: number
  daily: { day: string; active: number; new_active: number; ret: number; ret_launch: number; ret_older: number }[]
  cohorts: { day: string; new: number; d1: number; d3: number; d7: number; later: number; later2: number }[]
  weeks: { lo: string; hi: string; active: number; new_active: number; signups: number; ret: number; multi: number; from_prev: number }[]
}
export type HubNight = {
  link_id: string
  joined: number
  tables: number
  finished: number
  abandoned: number
  running: number
  reminds: number
  still_on: number
  signups: number
  back: number
  top3: { rank: number; wins: number; games: number }[]
}
export type OwnerHub = {
  version: string
  today: string
  funnel: HubFunnelDay[]
  lang: { lang: string; n: number }[]
  heavy: { day: string; heavy_players: number; heavy_games: number; all_games: number }[]
  onight: HubNight[]
  join: {
    code_join: number
    list_join: number
    made_room: number
    shared_invite: number
    got_friend_invite: number
    saved_apple: number
    saved_google: number
    saved_any: number
  }
  ret: HubRet
  back: { today: string; wk_new: number; wk_later: number; d1_new: number; d1_back: number; nights: { day: string; played: number; back: number; state: 'wait' | 'sofar' | 'done' }[] }
  groups: {
    today: string
    wk_new: number
    wk_back: number
    wk_new_due: number
    all_new: number
    all_back: number
    target_new: number
    wk_group_games: number
    wk_private: number
    wk_online: number
    wk_gn: number
  }
  group_t0: string
  group_target: number
  group_by: string
  ms: number
}

/** The Opening Nights the Hub reads (numbers.py ONIGHTS). */
export const NIGHTS: Record<string, string> = { NTCWNP: 'Fri Dec 11, 8-9 PM', GQLBRX: 'Sat Dec 12, 2-3 PM' }

/** The funnel's steps, as on the Hub. */
export const HUB_STEPS: { key: keyof HubFunnelDay; label: string }[] = [
  { key: 'new', label: 'Signed up' },
  { key: 'opened', label: 'Opened the app' },
  { key: 'setup', label: 'Finished first setup (name + look)' },
  { key: 'tried', label: 'Started a search or joined a room' },
  { key: 'game', label: 'Finished a first game' },
]

/** Sums over sign-up days; `back` only over days whose next day is over (as on the Hub). */
export function hubFunnelTotals(rows: HubFunnelDay[], today: string) {
  const keys = ['new', 'opened', 'setup', 'tried', 'searched', 'room', 'game', 'tut_try', 'tut_pass', 'tried_no_game', 'searched_no_game', 'room_no_game', 'stop_search', 'stop_alone', 'stop_pair', 'stop_other'] as const
  const t = Object.fromEntries(keys.map((k) => [k, rows.reduce((a, r) => a + n(r[k]), 0)])) as Record<(typeof keys)[number], number>
  const yesterday = new Date(`${today}T12:00:00Z`)
  yesterday.setUTCDate(yesterday.getUTCDate() - 1)
  const y = yesterday.toISOString().slice(0, 10)
  let old = rows.filter((r) => r.day < y)
  if (!old.length) old = rows.filter((r) => r.day < today)
  return { ...t, backBase: old.reduce((a, r) => a + n(r.new), 0), back: old.reduce((a, r) => a + n(r.back), 0) }
}

export type HubLoad = { ok: true; hub: OwnerHub } | { ok: false; reason: 'not_owner' | 'signed_out' | 'missing' | 'error'; detail?: string }

export async function loadHub(): Promise<HubLoad> {
  if (import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('mock')) {
    const kind = new URLSearchParams(window.location.search).get('mock')
    if (kind === 'old' || kind === 'nogroups' || kind === 'noeco') return { ok: false, reason: 'missing' }
    const { mockHub } = await import('./adminHubMock')
    return { ok: true, hub: mockHub() }
  }
  const sb = adminClient()
  if (!sb) return { ok: false, reason: 'error', detail: 'This build has no Supabase keys.' }
  const { data, error } = await sb.rpc('owner_stats_hub')
  if (error) {
    if (error.code === '42501' || /not_owner/.test(error.message)) return { ok: false, reason: 'not_owner' }
    if (error.code === 'PGRST301' || /JWT/i.test(error.message)) return { ok: false, reason: 'signed_out' }
    if (error.code === 'PGRST202' || error.code === '42883') return { ok: false, reason: 'missing' }
    return { ok: false, reason: 'error', detail: error.message }
  }
  return { ok: true, hub: data as OwnerHub }
}
