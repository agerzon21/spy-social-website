/**
 * Money, Online health, Safety and Membership on /admin (ADMIN-HUB-1214 part 2): one read, public.owner_stats_ops(p_days),
 * owner only, counts and prices only. The prices are in that function, not here: this file is in the public web bundle.
 */
import { adminClient, type Range } from './adminStats'

export type MoneyLine = { service: string; line: string; basis: 'measured' | 'estimate' | 'once' | 'free'; so_far: number; month_end: number; note: string }
export type OpsMoney = {
  month: string
  today: string
  days_in_month: number
  ceiling: number
  prices_read: string
  lines: MoneyLine[]
  so_far: number
  month_end: number
  days: { day: string; supabase: number; openai: number; other: number; total: number }[]
  size: { name: string; usd_day: number; at: string } | null
  outside: { line: string; usd: number; note: string }[]
  income: { sales: number; gross: number; proceeds: number }
}
export type OnlineCount = {
  searches: number
  people: number
  matched: number
  matched_people: number
  gave_up: number
  dropped: number
  now: number
  games: number
  night: number
  wait_match: number | null
  wait_quit: number | null
}
export type OnlineSet = {
  total: OnlineCount | null
  by_day: Record<string, OnlineCount & { peak: number }>
  by_hour: Record<string, number>
  by_game: Record<string, { searches: number; matched: number }>
  code_claims: number
  code_intercepts: number
}
export type OpsSafety = {
  cases: { open: number; urgent: number; child: number; overdue: number; oldest_open: string | null; opened: number; closed: number; actioned: number; median_hours: number | null; all_time: number }
  case_types: Record<string, number>
  reports: { in_range: number; all_time: number }
  alerts: { code: string; level: string; n: number; open: number; last: string }[]
  alerts_open: number
  holds: { integrity: number; integrity_ever: number; night: number; night_ever: number }
  sanctions_on: Record<string, number>
  waiting: Record<'review_requests' | 'auto_suspensions' | 'party_flags' | 'social_flags' | 'trade_flags' | 'pack_reports' | 'problem_reports', number>
  drawings: {
    checked: number
    ai: number
    free: number
    strike: number
    serious: number
    taken_down: number
    overturned: number
    failed: number
    skipped: number
    queued: number
    oldest_queued: string | null
    median_secs: number | null
  }
  by_day: Record<string, { cases: number; reports: number; alerts: number; drawings: number; flagged: number }>
}
export type FunnelCount = { views: number; people: number; taps: number; starts: number; cancels: number; app_ok: number; no_store: number }
export type FunnelSet = { active: number; total: FunnelCount | null; by_source: Record<string, FunnelCount>; by_day: Record<string, FunnelCount>; bought: number }
export type OwnerOps = {
  version: string
  days: number
  today: string
  from: string
  money: OpsMoney
  online: { real: OnlineSet; all: OnlineSet; first: string | null }
  safety: OpsSafety
  funnel: { real: FunnelSet; all: FunnelSet }
  ms: number
}

/** Where the membership page was opened from (the app's `source` on paywall_view). Anything new shows as it is named in the app. */
const PLACES: Record<string, string> = {
  vault_tab: 'Vault: Membership tab',
  vault_lifetime: 'Vault: a Lifetime item',
  practice_tab: 'Practice: the members card',
  custom_pack: 'Making a custom pack',
  translate: 'Chat translation',
  locker_border: 'Your Look: a border',
  deep_stats: 'Deeper stats',
  account_card: 'Account card',
  tutorial_end_line: 'End of the tutorial',
  tutorial_end_practice: 'End of the tutorial: practice',
  party_invite: 'Inviting to a party',
  pc_home: 'PC Home',
  unknown: 'Place not known',
  not_recorded: 'Before places were recorded (to Dec 6)',
}
export const placeName = (key: string) => PLACES[key] ?? key.replace(/_/g, ' ')

/** What each automatic alert means. The app's titles can hold player names, so the server sends only the code. */
const ALERTS: Record<string, string> = {
  digest: 'Daily summary (not a problem)',
  D16: 'Same small group playing a lot together',
  CSEA: 'Child-safety case not looked at yet',
  launch_watch: 'Server watch: something slow or limited',
  CRON: 'A server job failed',
  LOAD: 'An account asking for too much data (a script)',
  CREATOR: 'A creator joined',
  flag_flip: 'A switch was changed',
  BOOKS: 'Economy books did not add up',
  auth: 'Sign-in check',
  A0: 'The economy check stopped or restarted',
  A4: 'A large gift from us',
  A6: 'Opening Intercepts failed',
  other: 'Other',
}
export const alertName = (code: string) => ALERTS[code] ?? `Alert ${code}`

/** "45 s", "2 min 6 s", "33 min". */
export function secs(n: number | null | undefined): string {
  if (n == null) return '–'
  if (n < 60) return `${Math.round(n)} s`
  const m = Math.floor(n / 60)
  const r = Math.round(n - m * 60)
  return m >= 10 || r === 0 ? `${Math.round(n / 60)} min` : `${m} min ${r} s`
}

export type OpsLoad = { ok: true; ops: OwnerOps } | { ok: false; reason: 'not_owner' | 'signed_out' | 'missing' | 'error'; detail?: string }

export async function loadOps(range: Range): Promise<OpsLoad> {
  const days = range === 'all' ? 100_000 : range
  if (import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('mock')) {
    if (new URLSearchParams(window.location.search).get('mock')) return { ok: false, reason: 'missing' }
    const { mockOps } = await import('./adminOpsMock')
    return { ok: true, ops: mockOps() }
  }
  const sb = adminClient()
  if (!sb) return { ok: false, reason: 'error', detail: 'This build has no Supabase keys.' }
  const { data, error } = await sb.rpc('owner_stats_ops', { p_days: days })
  if (error) {
    if (error.code === '42501' || /not_owner/.test(error.message)) return { ok: false, reason: 'not_owner' }
    if (error.code === 'PGRST301' || /JWT/i.test(error.message)) return { ok: false, reason: 'signed_out' }
    if (error.code === 'PGRST202' || error.code === '42883') return { ok: false, reason: 'missing' }
    return { ok: false, reason: 'error', detail: error.message }
  }
  return { ok: true, ops: data as OwnerOps }
}
