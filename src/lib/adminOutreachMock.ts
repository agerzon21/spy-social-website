/**
 * Made-up creators for the Outreach tab: /admin?mock=outreach#outreach (dev server only: lib/adminMarketing loads this file only
 * when import.meta.env.DEV). Every name, link, note and number is invented. Spread over every status the tab shows, with emails
 * from 0 to 20 days ago so "Follow-up due" has rows. A save follows owner_outreach_set's rules (note replaced, a status step
 * stamps its day and takes the later days back), so the page can be tried as it will work.
 */
import type { Creator, CreatorChange, OutreachStatus, OwnerMarketing } from './adminMarketing'

const TODAY = '2026-12-24'
const back = (n: number) => new Date(Date.parse(`${TODAY}T12:00:00Z`) - n * 86_400_000).toISOString().slice(0, 10)

const FIRST = ['Pixel', 'Night', 'Cozy', 'Lucky', 'Velvet', 'Paper', 'Static', 'Amber', 'Quiet', 'Turbo', 'Maple', 'Echo', 'Clover', 'Neon', 'Foggy', 'Cobalt']
const LAST = ['Fox', 'Owl', 'Lantern', 'Badger', 'Comet', 'Otter', 'Raven', 'Kettle', 'Harbor', 'Moth', 'Pine', 'Signal']
const LANGS = ['en', 'en', 'en', 'es', 'ru', 'pt', 'en', 'fr']
const PLATFORMS = ['twitch', 'twitch', 'youtube', 'twitch', 'kick', 'youtube', 'tiktok']

/** [status, days since the email, days from the email to the answer, note, fee, code, followed up after n days] */
type Seed = [OutreachStatus, number | null, number, string, number, string | null, number | null]
const SEEDS: Seed[] = [
  ['streamed', 20, 2, 'Streamed Saturday, 40 viewers, wants a monthly night', 0, 'SAMPLELIVE', null],
  ['streamed', 16, 3, 'Posted a short; ask about a full stream', 0, null, null],
  ['has_code', 14, 2, 'Plans a stream after New Year', 0, 'SAMPLEONE', null],
  ['has_code', 9, 1, '', 0, 'SAMPLETWO', null],
  ['interested', 6, 1, 'Wants to try it with their Discord first', 0, null, null],
  ['interested', 3, 1, '', 0, null, null],
  ['interested', 12, 4, 'Agreed a small fee for a sponsored segment', 75, null, null],
  ['replied', 8, 2, 'Wants paid: asked about paid segments, no amount yet', 0, null, null],
  ['replied', 5, 1, 'Rate card: one sponsored hour', 150, null, null],
  ['replied', 2, 0, 'Asked how the creator code works; maybe after the holidays', 0, null, null],
  ['said_no', 15, 3, 'Only plays sponsored games', 0, null, null],
  ['said_no', 10, 1, 'Schedule full until March', 0, null, null],
  ['said_no', 4, 2, '', 0, null, null],
  ['bounced', 11, 0, 'Address on the channel page is old', 0, null, null],
  ['bounced', 6, 0, '', 0, null, null],
  ['emailed', 19, 0, '', 0, null, 9],
  ['emailed', 17, 0, 'Second email sent from the creator inbox', 0, null, 8],
  ['emailed', 13, 0, '', 0, null, null],
  ['emailed', 11, 0, '', 0, null, null],
  ['emailed', 9, 0, 'Streams Fridays only', 0, null, null],
  ['emailed', 8, 0, '', 0, null, null],
  ['emailed', 7, 0, '', 0, null, null],
  ['emailed', 6, 0, '', 0, null, null],
  ['emailed', 4, 0, '', 0, null, null],
  ['emailed', 2, 0, '', 0, null, null],
  ['emailed', 1, 0, '', 0, null, null],
  ['emailed', 0, 0, '', 0, null, null],
  ['not_contacted', null, 0, 'Skipped: no public address', 0, null, null],
  ['not_contacted', null, 0, 'Skipped: contact form has a captcha', 0, null, null],
  ['not_contacted', null, 0, 'Skipped: changed games', 0, null, null],
  ['not_contacted', null, 0, 'Plays party games weekly, good fit', 0, null, null],
]

const creator = (i: number): Creator => {
  const [status, ago, answer, note, fee, code, fu]: Seed = SEEDS[i] ?? ['not_contacted', null, 0, '', 0, null, null]
  const platform = PLATFORMS[i % PLATFORMS.length]
  const name = `${FIRST[i % FIRST.length]} ${LAST[(i * 5) % LAST.length]}${i >= FIRST.length ? ` ${Math.floor(i / FIRST.length) + 1}` : ''}`
  const slug = `sample_${name.toLowerCase().replace(/\s+/g, '_')}`
  const url =
    i === 29
      ? null
      : platform === 'youtube'
        ? `https://www.youtube.com/@${slug}`
        : platform === 'kick'
          ? `https://kick.com/${slug}`
          : platform === 'tiktok'
            ? `https://www.tiktok.com/@${slug}`
            : `https://www.twitch.tv/${slug}`
  const on = ago === null ? null : back(ago)
  const ans = ago === null ? null : back(Math.max(0, ago - answer))
  const has = (...s: OutreachStatus[]) => (s.includes(status) ? ans : null)
  return {
    id: i + 1,
    platform,
    url,
    name: i === 29 ? 'No link yet (made-up)' : name,
    language: LANGS[i % LANGS.length],
    followers: 600 + ((i * 7919) % 61_000),
    avg_viewers: platform === 'twitch' || platform === 'kick' ? 8 + ((i * 37) % 160) : null,
    batch: on ? `batch-0${1 + (i % 3)}` : null,
    status,
    emailed_on: on,
    followed_up_on: on && fu !== null ? back((ago ?? 0) - fu) : null,
    replied_on: has('replied', 'interested', 'said_no', 'has_code', 'streamed'),
    interested_on: has('interested', 'has_code', 'streamed'),
    said_no_on: has('said_no'),
    bounced_on: has('bounced'),
    code_on: has('has_code'),
    streamed_on: status === 'streamed' ? back(Math.max(0, (ago ?? 0) - answer - 4)) : null,
    note,
    fee,
    code,
  }
}

let list: Creator[] | null = null

export const mockOutreach = (): OwnerMarketing => {
  list ??= Array.from({ length: 64 }, (_, i) => creator(i))
  const by: OwnerMarketing['outreach']['by_status'] = {}
  for (const c of list) by[c.status] = (by[c.status] ?? 0) + 1
  const emailed = list.filter((c) => c.emailed_on)
  return {
    version: 'mock',
    today: TODAY,
    outreach: {
      n: list.length,
      emailed: emailed.length,
      emailed_today: emailed.filter((c) => c.emailed_on === TODAY).length,
      emailed_7d: emailed.filter((c) => (c.emailed_on ?? '') > back(7)).length,
      followed_up: list.filter((c) => c.followed_up_on).length,
      replied: emailed.filter((c) => c.replied_on).length,
      replied_7d: emailed.filter((c) => (c.replied_on ?? '') > back(7)).length,
      fees_agreed: list.filter((c) => c.status !== 'said_no' && c.status !== 'bounced').reduce((n, c) => n + c.fee, 0),
      by_status: by,
    },
    codes_active: 3,
    codes_ours: 0,
    due: 0,
    due_on: null,
    overdue: false,
    paid_shares: 0,
    paid_fees: 0,
    codes: [],
    creators: list.map((c) => ({ ...c })),
    ms: 9,
  }
}

/** _outreach_step, as in the database: the status becomes `to` today; later steps are taken back, a "no" keeps the history. */
const step = (r: Creator, to: OutreachStatus) => {
  if (r.status === to) return
  if (to === 'not_contacted') Object.assign(r, { emailed_on: null, followed_up_on: null })
  if (['not_contacted', 'emailed', 'bounced'].includes(to)) r.replied_on = null
  if (['not_contacted', 'emailed', 'bounced', 'replied'].includes(to)) Object.assign(r, { interested_on: null, said_no_on: null })
  if (['not_contacted', 'emailed', 'bounced', 'replied', 'interested'].includes(to)) r.code_on = null
  if (to !== 'streamed' && to !== 'said_no') r.streamed_on = null
  if (to !== 'bounced') r.bounced_on = null
  if (['emailed', 'bounced', 'replied'].includes(to)) r.emailed_on ??= TODAY
  if (to === 'replied' || (['interested', 'said_no', 'has_code'].includes(to) && r.emailed_on)) r.replied_on ??= TODAY
  if (to === 'interested') r.interested_on ??= TODAY
  if (to === 'said_no') r.said_no_on = TODAY
  if (to === 'bounced') r.bounced_on = TODAY
  if (to === 'has_code') r.code_on ??= TODAY
  if (to === 'streamed') r.streamed_on = TODAY
  r.status = to
}

export const mockOutreachSave = (id: number, ch: CreatorChange): { ok: boolean; error?: string } => {
  const c = list?.find((x) => x.id === id)
  if (!c) return { ok: false, error: 'this creator is not in the list' }
  if (ch.note !== undefined && /[A-Za-z0-9._%+-]@[A-Za-z0-9-]+\.[A-Za-z]/.test(ch.note)) return { ok: false, error: 'no email addresses here, they stay in your private folder' }
  const note = ch.note === undefined ? c.note : ch.note.replace(/\s+/g, ' ').trim()
  if (note.length > 500) return { ok: false, error: 'the note can have at most 500 characters' }
  if (ch.fee !== undefined && !(ch.fee >= 0 && ch.fee < 100_000)) return { ok: false, error: 'the fee must be 0 to 99,999.99 with at most 2 decimals' }
  if (ch.status === 'has_code' && !c.code) return { ok: false, error: 'pick their code first' }
  c.note = note
  if (ch.fee !== undefined) c.fee = ch.fee
  if (ch.status) step(c, ch.status)
  return { ok: true }
}
