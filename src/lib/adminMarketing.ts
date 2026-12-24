/**
 * Marketing on /admin (ADMIN-MARKETING-1215, ADMIN-HUB-1214 part 5): one read, public.owner_stats_marketing(), and one change at a
 * time, public.owner_outreach_set(...). Owner only. Creators' names and links come from the server and are never in this
 * file (it is in the public bundle); their email addresses are not in the database at all.
 */
import { adminClient } from './adminStats'

export const STATUSES = ['not_contacted', 'emailed', 'replied', 'interested', 'said_no', 'bounced', 'has_code', 'streamed'] as const
export type OutreachStatus = (typeof STATUSES)[number]
export const STATUS_WORD: Record<OutreachStatus, string> = {
  not_contacted: 'Not contacted',
  emailed: 'Emailed',
  replied: 'Replied',
  interested: 'Interested',
  said_no: 'Said no',
  bounced: 'Bounced',
  has_code: 'Has a code',
  streamed: 'Streamed',
}
const PLATFORMS: Record<string, string> = { twitch: 'Twitch', youtube: 'YouTube', kick: 'Kick', tiktok: 'TikTok' }
export const platformName = (p: string) => PLATFORMS[p] ?? ''

/** One creator. Days are New York days; each status has the day it was reached. */
export type Creator = {
  id: number
  platform: string
  url: string | null
  name: string
  language: string | null
  /** Followers (Twitch) or subscribers (YouTube). */
  followers: number | null
  /** Live viewers on average, where known. */
  avg_viewers: number | null
  batch: string | null
  status: OutreachStatus
  emailed_on: string | null
  followed_up_on: string | null
  replied_on: string | null
  interested_on: string | null
  said_no_on: string | null
  bounced_on: string | null
  code_on: string | null
  streamed_on: string | null
  note: string
  /** A flat fee we agreed to, US$. */
  fee: number
  code: string | null
}
export type CreatorCode = {
  code: string
  name: string
  share_pct: number
  /** false: switched off, listed only while money is owed on it. */
  active: boolean
  /** Our own code for tests or app review: left out of "real". */
  ours: boolean
  since: string
  viewers: number
  viewers_test: number
  purchases: number
  purchases_test: number
  refunds: number
  /** To pay now: the one month that is due, with unpaid earlier months already in it. */
  due: number
  due_on: string | null
  overdue: boolean
  later: number
  paid: number
  last_use: string | null
  last_use_all: string | null
  /** Finished games in private rooms their account is host of; null: the code has no account. */
  games: number | null
}
export type OwnerMarketing = {
  version: string
  today: string
  outreach: {
    n: number
    emailed: number
    emailed_today: number
    emailed_7d: number
    followed_up: number
    /** Answered our email, whatever came after. */
    replied: number
    replied_7d: number
    fees_agreed: number
    /** Each creator once: adds up to n. */
    by_status: Partial<Record<OutreachStatus, number>>
  }
  codes_active: number
  codes_ours: number
  due: number
  due_on: string | null
  overdue: boolean
  paid_shares: number
  paid_fees: number
  codes: CreatorCode[]
  creators: Creator[]
  ms: number
}

const DAY_OF: Record<OutreachStatus, keyof Creator | null> = {
  not_contacted: null,
  emailed: 'emailed_on',
  replied: 'replied_on',
  interested: 'interested_on',
  said_no: 'said_no_on',
  bounced: 'bounced_on',
  has_code: 'code_on',
  streamed: 'streamed_on',
}
/** The day the creator reached the status they are in. */
export const statusDay = (c: Creator) => {
  const k = DAY_OF[c.status]
  return k ? (c[k] as string | null) : null
}

const mock = () => (import.meta.env.DEV && typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('mock') : null)

export type MarketingLoad = { ok: true; marketing: OwnerMarketing } | { ok: false; reason: 'not_owner' | 'signed_out' | 'missing' | 'error'; detail?: string }

export async function loadMarketing(): Promise<MarketingLoad> {
  const which = mock()
  if (import.meta.env.DEV && which === 'outreach') {
    // ADMIN-OUTREACH-1224: the Outreach tab's own made-up list (?mock=outreach).
    const { mockOutreach } = await import('./adminOutreachMock')
    return { ok: true, marketing: mockOutreach() }
  }
  if (import.meta.env.DEV && which !== null) {
    const { mockMarketing } = await import('./adminMarketingMock')
    const marketing = mockMarketing(which)
    return marketing ? { ok: true, marketing } : { ok: false, reason: 'missing' }
  }
  const sb = adminClient()
  if (!sb) return { ok: false, reason: 'error', detail: 'This build has no Supabase keys.' }
  const { data, error } = await sb.rpc('owner_stats_marketing')
  if (error) {
    if (error.code === '42501' || /not_owner/.test(error.message)) return { ok: false, reason: 'not_owner' }
    if (error.code === 'PGRST301' || /JWT/i.test(error.message)) return { ok: false, reason: 'signed_out' }
    if (error.code === 'PGRST202' || error.code === '42883') return { ok: false, reason: 'missing' }
    return { ok: false, reason: 'error', detail: error.message }
  }
  return { ok: true, marketing: data as OwnerMarketing }
}

/** What can change on a creator. What is left out stays as it is; code '' takes the code off. */
export type CreatorChange = { status?: OutreachStatus; note?: string; fee?: number; code?: string; url?: string; name?: string }

export async function saveCreator(id: number, c: CreatorChange): Promise<{ ok: boolean; error?: string }> {
  if (import.meta.env.DEV && mock() === 'outreach') {
    const { mockOutreachSave } = await import('./adminOutreachMock')
    return mockOutreachSave(id, c)
  }
  if (import.meta.env.DEV && mock() !== null) {
    const { mockSave } = await import('./adminMarketingMock')
    return mockSave(id, c)
  }
  const sb = adminClient()
  if (!sb) return { ok: false, error: 'This build has no Supabase keys.' }
  const { error } = await sb.rpc('owner_outreach_set', {
    p_id: id,
    p_status: c.status ?? null,
    p_note: c.note ?? null,
    p_fee: c.fee ?? null,
    p_code: c.code ?? null,
    p_channel_url: c.url ?? null,
    p_name: c.name ?? null,
  })
  if (error) return { ok: false, error: /outreach: (.*)/.exec(error.message)?.[1] ?? error.message }
  return { ok: true }
}
