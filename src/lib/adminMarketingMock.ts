/**
 * Made-up creators for /admin?mock (dev server only: lib/adminMarketing loads this file only when import.meta.env.DEV). Every name,
 * link and number is invented. ?mock or ?mock=money: a filled list. ?mock=fresh: the list is in, no email sent yet.
 * ?mock=empty: nothing at all. Any other ?mock=... answers like a server without part 5.
 */
import type { Creator, CreatorChange, CreatorCode, OutreachStatus, OwnerMarketing } from './adminMarketing'

const TODAY = '2026-12-15'
const back = (n: number) => new Date(Date.parse(`${TODAY}T12:00:00Z`) - n * 86_400_000).toISOString().slice(0, 10)
const LANGS = ['en', 'en', 'en', 'es', 'ru', 'pt', 'en', 'fr']

/** [status, days since the email, note, fee, code] for the first rows; the rest are not contacted. */
const DONE: [OutreachStatus, number, string, number, string | null][] = [
  ['streamed', 9, 'Played Friday with 14 viewers, wants to do it monthly', 0, 'SAMPLEONE'],
  ['has_code', 8, 'Code sent, plans a stream next week', 0, 'SAMPLETWO'],
  ['interested', 6, 'Asked how prizes work; answer sent', 25, null],
  ['interested', 2, '', 0, null],
  ['replied', 3, 'Will look at it after the holidays', 0, null],
  ['said_no', 5, 'Only plays sponsored games', 0, null],
  ['bounced', 5, '', 0, null],
  ...Array.from({ length: 14 }, (_, i): [OutreachStatus, number, string, number, string | null] => ['emailed', i < 4 ? 0 : i < 9 ? 1 : 2, '', 0, null]),
]
const creator = (i: number): Creator => {
  const tw = i % 3 !== 1
  const [status, ago, note, fee, code] = DONE[i] ?? ['not_contacted', null, '', 0, null]
  const on = ago === null ? null : back(ago)
  const after = ago === null ? null : back(Math.max(0, ago - 1))
  const has = (...s: OutreachStatus[]) => (s.includes(status) ? after : null)
  return {
    id: i + 1,
    platform: tw ? 'twitch' : 'youtube',
    url: i === 7 ? null : tw ? `https://www.twitch.tv/sample_channel_${i + 1}` : `https://www.youtube.com/@sample-channel-${i + 1}`,
    name: i === 7 ? 'No link yet (email of Dec 15)' : `Sample Channel ${i + 1}`,
    language: i === 7 ? null : LANGS[i % LANGS.length],
    followers: i === 7 ? null : 900 + ((i * 7919) % 48_000),
    avg_viewers: tw && i !== 7 ? 15 + ((i * 37) % 120) : null,
    batch: on ? (i === 7 ? 'manual' : `batch-0${1 + (i % 2)}`) : null,
    status,
    emailed_on: on,
    followed_up_on: null,
    replied_on: has('replied', 'interested', 'said_no', 'has_code', 'streamed'),
    interested_on: has('interested', 'has_code', 'streamed'),
    said_no_on: has('said_no'),
    bounced_on: has('bounced'),
    code_on: has('has_code', 'streamed'),
    streamed_on: has('streamed'),
    note,
    fee,
    code,
  }
}
const CODE: CreatorCode = {
  code: 'SAMPLEONE', name: 'Sample Channel 1', share_pct: 10, active: true, ours: false, since: back(7), viewers: 34, viewers_test: 2, purchases: 6, purchases_test: 0,
  refunds: 1, due: 41.2, due_on: '2026-12-15', overdue: false, later: 3.9, paid: 0, last_use: back(0), last_use_all: back(0), games: 12,
}
const CODES: CreatorCode[] = [
  CODE,
  { ...CODE, code: 'SAMPLETWO', name: 'Sample Channel 2', since: back(6), viewers: 9, viewers_test: 0, purchases: 1, refunds: 0, due: 0, due_on: null, later: 1.12, last_use: back(3), last_use_all: back(3), games: 0 },
  { ...CODE, code: 'SAMPLEFREE', name: 'Sample Channel 3', since: back(0), viewers: 0, viewers_test: 0, purchases: 0, refunds: 0, due: 0, due_on: null, later: 0, last_use: null, last_use_all: null, games: null },
  { ...CODE, code: 'SAMPLEOURS', name: 'Our test code', share_pct: 0, ours: true, since: back(40), viewers: 0, viewers_test: 1, purchases: 0, refunds: 0, due: 0, due_on: null, later: 0, last_use: null, last_use_all: back(20), games: null },
]

let list: Creator[] | null = null
let kind = ''
const days = (c: Creator, n: number) => !!c.emailed_on && c.emailed_on > back(n)

export const mockMarketing = (which: string): OwnerMarketing | null => {
  if (!['', 'money', 'fresh', 'empty'].includes(which)) return null
  if (!list || kind !== which) {
    list = which === 'empty' ? [] : Array.from({ length: 180 }, (_, i) => creator(which === 'fresh' ? i + 200 : i))
    kind = which
  }
  const some = which === '' || which === 'money'
  const codes = some ? CODES : []
  const by: OwnerMarketing['outreach']['by_status'] = {}
  for (const c of list) by[c.status] = (by[c.status] ?? 0) + 1
  return {
    version: 'mock',
    today: TODAY,
    outreach: {
      n: list.length,
      emailed: list.filter((c) => c.emailed_on).length,
      emailed_today: list.filter((c) => days(c, 1)).length,
      emailed_7d: list.filter((c) => days(c, 7)).length,
      followed_up: 0,
      replied: list.filter((c) => c.emailed_on && c.replied_on).length,
      replied_7d: list.filter((c) => c.emailed_on && c.replied_on && c.replied_on > back(7)).length,
      fees_agreed: list.filter((c) => c.status !== 'said_no' && c.status !== 'bounced').reduce((n, c) => n + c.fee, 0),
      by_status: by,
    },
    codes_active: codes.filter((c) => !c.ours).length,
    codes_ours: codes.filter((c) => c.ours).length,
    due: codes.reduce((n, c) => n + c.due, 0),
    due_on: some ? '2026-12-15' : null,
    overdue: false,
    paid_shares: 0,
    paid_fees: some ? 500 : 0,
    codes,
    creators: list.map((c) => ({ ...c })),
    ms: 12,
  }
}

const STEP: Partial<Record<OutreachStatus, 'emailed_on' | 'replied_on' | 'interested_on' | 'said_no_on' | 'bounced_on' | 'code_on' | 'streamed_on'>> = {
  emailed: 'emailed_on', replied: 'replied_on', interested: 'interested_on', said_no: 'said_no_on', bounced: 'bounced_on', has_code: 'code_on', streamed: 'streamed_on',
}
export const mockSave = (id: number, ch: CreatorChange): { ok: boolean; error?: string } => {
  const c = list?.find((x) => x.id === id)
  if (!c) return { ok: false, error: 'this creator is not in the list' }
  if (ch.note !== undefined && /\S@\S+\.\S/.test(ch.note)) return { ok: false, error: 'no email addresses here, they stay in your private folder' }
  if (ch.note !== undefined) c.note = ch.note
  if (ch.fee !== undefined) c.fee = ch.fee
  if (ch.url !== undefined) Object.assign(c, { url: ch.url, name: ch.name || 'sample_link', platform: 'twitch' })
  if (ch.code !== undefined) c.code = ch.code || null
  const to = ch.status ?? (ch.code && c.status !== 'streamed' ? 'has_code' : undefined)
  if (to) {
    c.status = to
    const k = STEP[to]
    if (k) c[k] = TODAY
    if (to === 'replied' || to === 'interested') c.replied_on ??= TODAY
    if (to === 'replied' || to === 'bounced') c.emailed_on ??= TODAY
  }
  return { ok: true }
}
