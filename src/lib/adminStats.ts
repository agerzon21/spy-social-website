/**
 * The owner's stats page (/admin, ADMIN-STATS-PAGE-1209): its own sign-in and its one read.
 *
 * Sign-in: the owner's normal SpySocial account (email + password, Supabase Auth's password grant, as the browser
 * Owner Console's lock does in the app). The session lives in sessionStorage under its own key, so it ends with the
 * tab (the pattern from the photography site's admin) and never touches the site's other Supabase client. After
 * IDLE_MS without activity the page signs out.
 *
 * Data: one RPC, public.owner_stats(p_days), SECURITY DEFINER, which raises 42501 'not_owner' unless is_owner().
 * It returns aggregate counts only (no ids, emails or names). Everything here is shaped by that function. Since
 * ADMIN-REAL-1210 every number comes three ways: real (test / bot / staff / owner accounts left out), all, test = all - real.
 * Since ADMIN-GAMES-1213 games are also split by room, and days that are over for good come from daily totals kept forever.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export const IDLE_MS = 30 * 60_000
/** localStorage key for the "Real players only" / "Include test accounts" switch ('all' = include; anything else = real only). */
export const SHOW_KEY = 'ss-owner-stats-show'
/** localStorage key for the chosen range. */
export const RANGE_KEY = 'ss-owner-stats-range'
export const RANGES = [7, 14, 30, 90, 'all'] as const
export type Range = (typeof RANGES)[number]
/** A server older than ADMIN-GAMES-1213 answers 60 days at most. */
export const OLD_SERVER_RANGES: readonly Range[] = [7, 14, 30]
export const rangeLabel = (r: Range) => (r === 'all' ? 'All time' : `${r} days`)
/** "All time": more days than there are; the server stops at the first day it has. */
const ALL_DAYS = 100_000

/** What people did in the app is on record from this New York day, games from the next; before it only new accounts are. */
export const EVENTS_FROM = '2026-10-02'
export const GAMES_FROM = '2026-10-03'

export type NewDay = {
  new_total: number
  new_saved: number
  new_guest: number
  ios: number
  android: number
  web: number
  unknown: number
  /** People from that day's new accounts with any activity on the next New York day; null for today. */
  d1_back: number | null
}

export type ActivityDay = {
  day: string
  active: number
  played: number
  games: number
  games_talk: number
  games_sketch: number
  games_other: number
  /** Games by room (ADMIN-GAMES-1213; missing on an older server). games = private + online + unknown. */
  games_private?: number
  games_online?: number
  games_room_unknown?: number
  member_views: number
  member_taps: number
  purchases: number
}

/**
 * Friend groups that played on one day (ADMIN-GROUPS-1213). A group = everyone linked by the same private room that day,
 * 2 or more people; new = no two of them had played together before. `groups_returned` = how many of that day's NEW
 * groups have played together again on a later day, so far.
 */
export type GroupsDay = {
  groups_played: number
  groups_new: number
  groups_returned: number
  groups_players: number
  hosts: number
  hosts_new_person: number
}

export type Funnel = {
  from: string
  to: string
  opened: number
  first_run_done: number
  into_room: number
  finished_game: number
  came_back_d1: number
  came_back_d1_finished: number
  came_back_later: number
}

export type Sources = {
  languages: { lang: string; n: number }[]
  invite_shares: number
  joins_by_code: number
  joins_from_list: number
  saved_google: number
  saved_apple: number
  saved_email: number
  friend_adds: Record<string, number> | null
  creator_invites_claimed: number
  country: null
}

/** One set of numbers: real players only, everyone, or only the test accounts (everyone minus real). */
export type StatsSet = {
  new_by_day: Record<string, NewDay>
  activity_by_day: ActivityDay[]
  /** Only days with a group; missing on a server older than ADMIN-GROUPS-1213. */
  groups_by_day?: Record<string, GroupsDay>
  funnel: Funnel | null
  sources: Sources
}

export type OwnerStats = StatsSet & {
  generated_at: string
  tz: string
  days: number
  today: string
  /** 'admin-real-1210' and later: the answer carries real / all / test (ADMIN-REAL-1210). The top-level set = real. */
  version?: string
  /** The first day on record, and the first day that is still counted live (ADMIN-GAMES-1213). */
  history_from?: string | null
  live_from?: string
  /** false: too many games to count friend groups live, so they are as of last night and today is missing. */
  groups_live?: boolean
  real?: StatsSet
  all?: StatsSet
  test?: StatsSet
  ms: number
}

/** The sets the page can show. `all` and `test` are null when the server is older than ADMIN-REAL-1210. */
export type StatsViews = { real: StatsSet; all: StatsSet | null; test: StatsSet | null }

export function statsViews(s: OwnerStats): StatsViews {
  const real = s.real ?? { new_by_day: s.new_by_day, activity_by_day: s.activity_by_day, funnel: s.funnel, sources: s.sources }
  return s.all && s.test ? { real, all: s.all, test: s.test } : { real, all: null, test: null }
}

/** The server splits games by room and keeps the whole history (ADMIN-GAMES-1213). */
export const hasRooms = (s: OwnerStats) => s.activity_by_day.some((a) => a.games_private != null)

/** One row of the daily table: the activity of that day plus its new accounts. */
export type DayRow = ActivityDay & { fresh: NewDay | null; isToday: boolean; isYesterday: boolean }

export function dayRows(s: StatsSet, today: string): DayRow[] {
  const yesterday = shiftDay(today, -1)
  return s.activity_by_day.map((a) => ({
    ...a,
    fresh: s.new_by_day[a.day] ?? null,
    isToday: a.day === today,
    isYesterday: a.day === yesterday,
  }))
}

/** One day of games: what is on screen (`test` = the part of it with no real player, when test accounts are included). */
export type GamesDay = { day: string; priv: number; online: number; other: number; test: number | null }

/** Every day from the first to the last, oldest first, for the chart. */
export function chartDays(
  rows: { day: string; games_private?: number; games_online?: number; games_room_unknown?: number }[],
  testGames: Map<string, number> | null,
  from: string,
): GamesDay[] {
  const by = new Map(rows.map((r) => [r.day, r]))
  const all = rows.map((r) => r.day).sort()
  const out: GamesDay[] = []
  if (!all.length) return out
  for (let d = all[0] < from ? from : all[0]; d <= all[all.length - 1]; d = shiftDay(d, 1)) {
    const r = by.get(d)
    out.push({ day: d, priv: r?.games_private ?? 0, online: r?.games_online ?? 0, other: r?.games_room_unknown ?? 0, test: testGames ? testGames.get(d) ?? 0 : null })
  }
  return out
}

/** The server counts friend groups (ADMIN-GROUPS-1213). */
export const hasGroups = (s: OwnerStats) => !!s.real?.groups_by_day

export type GroupsRow = GroupsDay & { day: string }
const NO_GROUPS: GroupsDay = { groups_played: 0, groups_new: 0, groups_returned: 0, groups_players: 0, hosts: 0, hosts_new_person: 0 }

/** Every day of the range with games on record, newest first; a day without a group is 0. */
export function groupRows(s: StatsSet, until: string): GroupsRow[] {
  return s.activity_by_day
    .filter((a) => a.day >= GAMES_FROM && a.day <= until)
    .map((a) => ({ ...NO_GROUPS, ...s.groups_by_day?.[a.day], day: a.day }))
}

/** Sums over the rows. `started` / `returned` leave today out: a group that started today cannot have come back yet. */
export function groupTotals(rows: GroupsRow[], today: string) {
  const t = { played: 0, fresh: 0, players: 0, started: 0, returned: 0 }
  for (const r of rows) {
    t.played += r.groups_played
    t.fresh += r.groups_new
    t.players += r.groups_players
    if (r.day < today) {
      t.started += r.groups_new
      t.returned += r.groups_returned
    }
  }
  return t
}

export type Totals = ReturnType<typeof totals>

export function totals(s: StatsSet, today: string) {
  const t = { new_total: 0, new_saved: 0, new_guest: 0, ios: 0, android: 0, web: 0, unknown: 0, d1_back: 0, d1_base: 0 }
  for (const [day, d] of Object.entries(s.new_by_day)) {
    t.new_total += d.new_total
    t.new_saved += d.new_saved
    t.new_guest += d.new_guest
    t.ios += d.ios
    t.android += d.android
    t.web += d.web
    t.unknown += d.unknown
    if (day < today && day >= EVENTS_FROM && d.d1_back != null) {
      t.d1_back += d.d1_back
      t.d1_base += d.new_total
    }
  }
  let games = 0
  let gamesPrivate = 0
  let gamesOnline = 0
  let purchases = 0
  let memberViews = 0
  let memberTaps = 0
  for (const a of s.activity_by_day) {
    games += a.games
    gamesPrivate += a.games_private ?? 0
    gamesOnline += a.games_online ?? 0
    purchases += a.purchases
    memberViews += a.member_views
    memberTaps += a.member_taps
  }
  return { ...t, games, gamesPrivate, gamesOnline, purchases, memberViews, memberTaps }
}

export type Step = { key: keyof Funnel; label: string; n: number }

/** The funnel's four steps in order (each includes the later ones), then the biggest drop between two of them. */
export function funnelSteps(f: Funnel): { steps: Step[]; worst: { from: Step; to: Step; lost: number; pct: number } | null } {
  const steps: Step[] = [
    { key: 'opened', label: 'Opened the app (new account)', n: f.opened },
    { key: 'first_run_done', label: 'Finished first run (reached Home)', n: f.first_run_done },
    { key: 'into_room', label: 'Searched or joined a room', n: f.into_room },
    { key: 'finished_game', label: 'Finished a first game', n: f.finished_game },
  ]
  let worst: { from: Step; to: Step; lost: number; pct: number } | null = null
  for (let i = 1; i < steps.length; i++) {
    const from = steps[i - 1]
    const to = steps[i]
    if (from.n <= 0) continue
    const lost = from.n - to.n
    const pct = lost / from.n
    if (!worst || pct > worst.pct) worst = { from, to, lost, pct }
  }
  return { steps, worst }
}

export function pct(n: number, of: number): string {
  if (of <= 0) return '–'
  const p = (100 * n) / of
  return p > 0 && p < 1 ? '<1%' : `${Math.round(p)}%`
}

export function shiftDay(iso: string, by: number): string {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + by)
  return d.toISOString().slice(0, 10)
}

/** "Wed 9 Dec" for a New York day. */
export function dayLabel(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`)
  return d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })
}

/** "Dec 9": an axis label. */
export function shortDay(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' })
}

/** "Mon, Apr 28, 2025": a day far enough back to need its year. */
export function longDay(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

const LANG_NAMES: Record<string, string> = {
  en: 'English', ru: 'Russian', es: 'Spanish', ar: 'Arabic', hi: 'Hindi', bn: 'Bengali', 'zh-Hans': 'Chinese',
  zh: 'Chinese', id: 'Indonesian', 'pt-BR': 'Portuguese', pt: 'Portuguese', fr: 'French', unset: 'Not set',
}
export const langName = (code: string) => LANG_NAMES[code] ?? code

/** The page's own Supabase client: session in sessionStorage under its own key (null: the build has no keys). */
let client: SupabaseClient | null | undefined
export function adminClient(): SupabaseClient | null {
  if (client !== undefined) return client
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  client =
    url && key && typeof window !== 'undefined'
      ? createClient(url, key, {
          auth: {
            storage: window.sessionStorage,
            storageKey: 'ss-owner-stats',
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: false,
          },
        })
      : null
  return client
}

export type LoadResult = { ok: true; stats: OwnerStats } | { ok: false; reason: 'not_owner' | 'signed_out' | 'error'; detail?: string }

export async function loadStats(range: Range): Promise<LoadResult> {
  const days = range === 'all' ? ALL_DAYS : range
  if (import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('mock')) {
    const { mockStats } = await import('./adminStatsMock')
    return { ok: true, stats: mockStats(days, new URLSearchParams(window.location.search).get('mock')) }
  }
  const sb = adminClient()
  if (!sb) return { ok: false, reason: 'error', detail: 'This build has no Supabase keys.' }
  const { data, error } = await sb.rpc('owner_stats', { p_days: days })
  if (error) {
    if (error.code === '42501' || /not_owner/.test(error.message)) return { ok: false, reason: 'not_owner' }
    if (error.code === 'PGRST301' || /JWT/i.test(error.message)) return { ok: false, reason: 'signed_out' }
    return { ok: false, reason: 'error', detail: error.message }
  }
  return { ok: true, stats: data as OwnerStats }
}
