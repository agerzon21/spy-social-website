/**
 * The Economy tab of /admin (ADMIN-HUB-1214): its one read, public.owner_stats_economy(p_days), owner only, counts only.
 * Like owner_stats it answers real (test / bot / staff / owner accounts left out) and all; test = all - real is worked
 * out here, number by number. Intercepts are counted by where they came from: gifts are ours (Welcome, the pre-launch
 * thank-you, other grants) and creator codes; earned = by playing (daily, streak, Game Night).
 */
import { adminClient, shiftDay, type Range } from './adminStats'

export type EcoKind = { given: number; given_opened: number; opened: number; waiting: number }
export type EcoDay = { given_gift: number; given_earned: number; opened_gift: number; opened_earned: number; openers: number }

export type EcoSet = {
  /** Per source: given in the days, how many of those are opened now, opened in the days, waiting unopened now (any day). */
  kinds: Record<string, EcoKind>
  by_day: Record<string, EcoDay>
  rarity: { by: Record<string, number>; unique: number; duplicates: number }
  people: { given: number; opened: number; waiting: number }
  intel: {
    kinds: Record<string, { n: number; sum: number }>
    /** Intel earned by playing (daily rewards + games), per day. */
    play_by_day: Record<string, number>
    now: { balance: number; locked: number; holders: number }
  }
  gn: { balance: number; holders: number }
  market: { trades_started: number; trades_done: number; orders: number; fills: number; sales: number; listings: number; moved: number; trade_ups: number }
  members: {
    members: number
    gift_pass: number
    gift_lifetime: number
    paid_pass: number
    paid_lifetime: number
    bought: number
    refunded: number
    usd: number
  }
}

export type OwnerEconomy = {
  version: string
  generated_at: string
  tz: string
  days: number
  today: string
  from: string
  history_from: string | null
  real: EcoSet
  all: EcoSet
  ms: number
}

/** Where an Intercept came from, in the order the page lists them. `always`: shown even at 0 (the owner asked for them). */
export const KINDS: { key: string; label: string; gift: boolean; always?: boolean }[] = [
  { key: 'welcome', label: 'Welcome gift', gift: true, always: true },
  { key: 'thanks', label: 'Pre-launch thank-you', gift: true },
  { key: 'gift_other', label: 'Other gifts from us', gift: true },
  { key: 'creator', label: 'Creator codes', gift: true },
  { key: 'daily', label: 'Daily play', gift: false, always: true },
  { key: 'streak', label: 'Streak rewards', gift: false, always: true },
  { key: 'game_night', label: 'Game Night', gift: false, always: true },
  { key: 'other', label: 'Other', gift: false },
]
const GIFT_KEYS = new Set(KINDS.filter((k) => k.gift).map((k) => k.key))
export const isGift = (key: string) => GIFT_KEYS.has(key)

export const RARITIES: { key: string; label: string }[] = [
  { key: 'common', label: 'Common' },
  { key: 'uncommon', label: 'Uncommon' },
  { key: 'rare', label: 'Rare' },
  { key: 'epic', label: 'Epic' },
  { key: 'mythic', label: 'Mythic' },
  { key: 'legendary', label: 'Legendary' },
]

/** Intel ledger kinds, grouped for the page. */
export const INTEL_PLAY = ['daily', 'game', 'shred']
export const INTEL_MARKET_PREFIX = ['market_', 'trade_']

const ZERO_KIND: EcoKind = { given: 0, given_opened: 0, opened: 0, waiting: 0 }
export const kindOf = (s: EcoSet, key: string): EcoKind => ({ ...ZERO_KIND, ...s.kinds[key] })

/** Sums of the kinds, split into gifts and earned. */
export function ecoTotals(s: EcoSet) {
  const t = { given: 0, givenGift: 0, givenEarned: 0, openedOfGiven: 0, openedOfGift: 0, openedOfEarned: 0, opened: 0, openedGift: 0, waiting: 0 }
  for (const [key, k] of Object.entries(s.kinds)) {
    const gift = isGift(key)
    t.given += k.given
    t.opened += k.opened
    t.waiting += k.waiting
    t.openedOfGiven += k.given_opened
    if (gift) {
      t.givenGift += k.given
      t.openedOfGift += k.given_opened
      t.openedGift += k.opened
    } else {
      t.givenEarned += k.given
      t.openedOfEarned += k.given_opened
    }
  }
  return t
}

/** Intel moves in the days: earned by playing, Black Market / trade moves (net), our own adjustments (net). */
export function intelTotals(s: EcoSet) {
  let play = 0
  let market = 0
  let ours = 0
  const by: Record<string, number> = {}
  for (const [kind, v] of Object.entries(s.intel.kinds)) {
    by[kind] = v.sum
    if (INTEL_PLAY.includes(kind)) play += v.sum
    else if (INTEL_MARKET_PREFIX.some((p) => kind.startsWith(p))) market += v.sum
    else ours += v.sum
  }
  return { play, market, ours, by }
}

/** all - real, number by number (the test accounts' share). */
export function minus<T>(all: T, real: T): T {
  if (typeof all === 'number') return ((all as number) - (typeof real === 'number' ? (real as number) : 0)) as T
  if (all && typeof all === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(all as Record<string, unknown>)) out[k] = minus(v, (real as Record<string, unknown> | null)?.[k])
    return out as T
  }
  return all
}

/** One chart / table row per day from the first day of the range (or the first day on record) to today, oldest first. */
export function ecoDays(s: EcoSet, from: string, today: string, historyFrom: string | null) {
  const start = historyFrom && historyFrom > from ? historyFrom : from
  const out: (EcoDay & { day: string; intel: number })[] = []
  for (let d = start; d <= today; d = shiftDay(d, 1)) {
    const x = s.by_day[d]
    out.push({ day: d, given_gift: x?.given_gift ?? 0, given_earned: x?.given_earned ?? 0, opened_gift: x?.opened_gift ?? 0, opened_earned: x?.opened_earned ?? 0, openers: x?.openers ?? 0, intel: s.intel.play_by_day[d] ?? 0 })
  }
  return out
}

export type EcoLoad = { ok: true; eco: OwnerEconomy } | { ok: false; reason: 'not_owner' | 'signed_out' | 'missing' | 'error'; detail?: string }

const ALL_DAYS = 100_000

export async function loadEconomy(range: Range): Promise<EcoLoad> {
  const days = range === 'all' ? ALL_DAYS : range
  if (import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('mock')) {
    const kind = new URLSearchParams(window.location.search).get('mock')
    if (kind === 'old' || kind === 'nogroups' || kind === 'noeco') return { ok: false, reason: 'missing' }
    const { mockEconomy } = await import('./adminEconomyMock')
    return { ok: true, eco: mockEconomy(days) }
  }
  const sb = adminClient()
  if (!sb) return { ok: false, reason: 'error', detail: 'This build has no Supabase keys.' }
  const { data, error } = await sb.rpc('owner_stats_economy', { p_days: days })
  if (error) {
    if (error.code === '42501' || /not_owner/.test(error.message)) return { ok: false, reason: 'not_owner' }
    if (error.code === 'PGRST301' || /JWT/i.test(error.message)) return { ok: false, reason: 'signed_out' }
    // No such function yet: the server step (admin_hub_1214) has not been applied.
    if (error.code === 'PGRST202' || error.code === '42883') return { ok: false, reason: 'missing' }
    return { ok: false, reason: 'error', detail: error.message }
  }
  return { ok: true, eco: data as OwnerEconomy }
}
