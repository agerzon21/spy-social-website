/**
 * Outreach on /admin (ADMIN-OUTREACH-1224): the owner's own view of public.creator_outreach, read by the same RPC as Marketing
 * (public.owner_stats_marketing) and changed one row at a time by public.owner_outreach_set (lib/adminMarketing: saveCreator).
 * No database change. Creators' names and links come from the server only; this file (in the public bundle) has none, and no
 * email address is anywhere on the page (the server refuses one in a note too).
 *
 * The owner sees seven statuses (+ "Skipped"); the database has eight. The mapping, and what each button writes, chosen so a
 * write always reads back as the group that was clicked (ADMIN-OUTREACH-1224, "talking" added on the coordinator's follow-up):
 *
 *   group      shown as                            read from the database                               a button writes
 *   match      Good match (not contacted yet)      not_contacted, note not "Skipped: ..."               not_contacted
 *   skipped    Skipped (we chose not to email)     not_contacted, note "Skipped: ..."                   the "Skipped: " note prefix, status kept
 *   contacted  Contacted, no reply                 emailed, bounced (tagged "bounced")                  emailed
 *   talking    Replied: talking                    replied, fee 0 and note not "Wants paid..."          replied (only the note when already replied)
 *   paid       Replied: wants paid                 replied, fee > 0 or note "Wants paid..." (: optional) replied + the "Wants paid: " note prefix + an optional fee
 *   yes        Replied: yes                        interested, has_code                                 interested
 *   no         Rejected                            said_no                                              said_no
 *   live       Live (creator posted or streamed)   streamed                                             streamed
 *
 * Why "wants paid" is read from the note and not only the fee: fee_usd is NOT NULL DEFAULT 0 and a creator who asks for money
 * often names no amount, so the fee alone cannot tell "wants paid" from "still talking". The "Wants paid: " prefix works like
 * "Skipped: ": added in front, the rest of the note kept, within the 500 characters. Moving to any other group takes both
 * prefixes off; "Talking" on a row with a fee also sets the fee to 0 (asked first), else it would still read as wants paid. A
 * button that writes the status the row already has sends no status, so no day moves. "yes" writes interested, never has_code:
 * has_code needs a creator code first (the RPC refuses it otherwise) and is set from the Marketing tab's code picker, or by
 * p_code. Clicking the group a row is already in writes nothing (so a has_code row never drops back to interested, and a
 * bounced row stays bounced), except "Wants paid", which opens its amount again.
 *
 * What owner_outreach_set does (admin_marketing_1215, part5/forward.sql):
 * - p_note REPLACES the note (NULL = leave it). The server trims it and folds every run of spaces, tabs and new lines into one
 *   space; at most 500 characters; text that looks like an email address is refused. So the note editor starts from the note.
 * - p_status steps through _outreach_step on today's New York day: emailed/replied/bounced stamp emailed_on if empty; replied,
 *   and interested/said_no/has_code after an email, stamp replied_on if empty; each status stamps its own *_on day. Going back
 *   takes the later days away (not_contacted clears emailed_on and followed_up_on; emailed clears the reply days). Setting the
 *   status a row already has changes nothing.
 * - p_fee: 0 to 99,999.99, two decimals at most; NULL leaves the fee as it is (so a blank amount is allowed).
 */
import type { Creator, CreatorChange, OutreachStatus } from './adminMarketing'

export type Group = 'match' | 'skipped' | 'contacted' | 'talking' | 'paid' | 'yes' | 'no' | 'live'

/** Order of the cards and the status buttons. */
export const GROUPS: { id: Group; label: string; short: string; blurb: string }[] = [
  { id: 'match', label: 'Good match', short: 'Good match', blurb: 'not contacted yet' },
  { id: 'contacted', label: 'Contacted, no reply', short: 'No reply', blurb: 'emailed, waiting' },
  { id: 'talking', label: 'Replied: talking', short: 'Talking', blurb: 'answered, still talking' },
  { id: 'paid', label: 'Replied: wants paid', short: 'Wants paid', blurb: 'answered, wants a fee' },
  { id: 'yes', label: 'Replied: yes', short: 'Yes', blurb: 'said yes or has a code' },
  { id: 'no', label: 'Rejected', short: 'Rejected', blurb: 'said no' },
  { id: 'live', label: 'Live', short: 'Live', blurb: 'posted or streamed' },
  { id: 'skipped', label: 'Skipped', short: 'Skipped', blurb: 'we chose not to email' },
]
export const groupLabel = (g: Group) => GROUPS.find((x) => x.id === g)?.label ?? g

/** The database status each status button writes (see the table above). Skipped is a note prefix, not a status. */
export const WRITES: Record<Exclude<Group, 'skipped'>, OutreachStatus> = {
  match: 'not_contacted',
  contacted: 'emailed',
  talking: 'replied',
  paid: 'replied',
  yes: 'interested',
  no: 'said_no',
  live: 'streamed',
}

const SKIP = /^\s*skipped:\s*/i
export const isSkipped = (note: string) => SKIP.test(note)
/** "Skipped: " in front, the rest of the note kept. Null: it would pass the 500 characters. */
export const skipNote = (note: string): string | null => {
  const n = `Skipped: ${note.replace(SKIP, '').trim()}`.trim()
  return n.length > NOTE_MAX ? null : n
}
export const unskipNote = (note: string) => note.replace(SKIP, '').trim()

const PAID = /^\s*wants paid\b:?\s*/i
export const isWantsPaid = (note: string) => PAID.test(note)
/** The note with neither prefix: what any other group keeps. */
export const plainNote = (note: string) => note.replace(SKIP, '').replace(PAID, '').trim()

/**
 * The one call a status button makes, or an error to show. `fee`: the amount typed for "Wants paid" (undefined = leave it).
 * Only what changes is sent: no status when the row already has it, no note when it stays the same.
 */
export const changeFor = (c: Creator, to: Exclude<Group, 'skipped'>, fee?: number): CreatorChange | { error: string } => {
  const plain = plainNote(c.note)
  const note = to === 'paid' ? `Wants paid: ${plain}`.trim() : plain
  if (note.length > NOTE_MAX) return { error: `The note is too long to add “Wants paid: ”; shorten it first.` }
  const ch: CreatorChange = {}
  if (c.status !== WRITES[to]) ch.status = WRITES[to]
  if (note !== c.note) ch.note = note
  if (to === 'paid' && fee !== undefined && fee !== c.fee) ch.fee = fee
  if (to === 'talking' && c.fee > 0) ch.fee = 0
  return ch
}

export const groupOf = (c: Creator): Group => {
  switch (c.status) {
    case 'not_contacted':
      return isSkipped(c.note) ? 'skipped' : 'match'
    case 'emailed':
    case 'bounced':
      return 'contacted'
    case 'replied':
      return c.fee > 0 || isWantsPaid(c.note) ? 'paid' : 'talking'
    case 'interested':
    case 'has_code':
      return 'yes'
    case 'said_no':
      return 'no'
    case 'streamed':
      return 'live'
  }
}

export const NOTE_MAX = 500
/** The same test the server makes: text that looks like an email address is refused. */
export const looksLikeEmail = (t: string) => /[A-Za-z0-9._%+-]@[A-Za-z0-9-]+\.[A-Za-z]/.test(t)
/** What the server will store: trimmed, every run of spaces and new lines one space. */
export const cleanNote = (t: string) => t.replace(/[\s\p{Cc}]+/gu, ' ').trim()

/** Days after which a contacted creator with no reply is due a follow-up. */
export const FOLLOW_UP_DAYS = 7

const dayNum = (d: string) => Math.floor(Date.parse(`${d}T12:00:00Z`) / 86_400_000)
const later = (...ds: (string | null)[]) => ds.reduce<string | null>((a, d) => (d && (!a || d > a) ? d : a), null)

/** The day we last wrote to them: the email, or the follow-up when that is later. */
export const lastContact = (c: Creator) => later(c.emailed_on, c.followed_up_on)
/** Whole days from `d` to `today` (both New York days). */
export const daysFrom = (d: string | null, today: string) => (d ? Math.max(0, dayNum(today) - dayNum(d)) : null)
/** Days since we last wrote, or null when we never did. */
export const daysSince = (c: Creator, today: string) => daysFrom(lastContact(c), today)

/** Contacted, no reply (not bounced) for 7 days or more since the email or the follow-up, whichever is later. */
export const followUpDue = (c: Creator, today: string) => c.status === 'emailed' && (daysSince(c, today) ?? 0) >= FOLLOW_UP_DAYS

/** Their newest answer: replied_on, interested_on or said_no_on. */
export const lastReply = (c: Creator): { on: string; word: string } | null => {
  const on = later(c.replied_on, c.interested_on, c.said_no_on)
  if (!on) return null
  const word = on === c.said_no_on ? 'said no' : on === c.interested_on ? 'said yes' : 'replied'
  return { on, word }
}

/** A short next step in plain words, from the status and the days. `soon`: highlighted as something to do now. */
export const nextStep = (c: Creator, today: string): { text: string; soon: boolean } => {
  const g = groupOf(c)
  const d = daysSince(c, today)
  switch (g) {
    case 'match':
      return { text: 'Send the first email', soon: false }
    case 'skipped':
      return { text: 'Nothing (skipped)', soon: false }
    case 'contacted':
      if (c.status === 'bounced') return { text: 'Find another way to reach them', soon: true }
      if (followUpDue(c, today)) return { text: c.followed_up_on ? 'Follow up again or let go' : 'Follow up', soon: true }
      return { text: `Wait; follow up in ${FOLLOW_UP_DAYS - (d ?? 0)} ${FOLLOW_UP_DAYS - (d ?? 0) === 1 ? 'day' : 'days'}`, soon: false }
    case 'talking':
      return { text: 'Answer their question', soon: true }
    case 'paid':
      return { text: c.fee > 0 ? 'Decide: pay or pass' : 'Ask their price, then decide', soon: true }
    case 'yes':
      return c.code ? { text: 'Watch for their stream', soon: false } : { text: 'Send their creator code', soon: true }
    case 'no':
      return { text: 'Nothing; don’t write again', soon: false }
    case 'live':
      return { text: 'Thank them, share the clip', soon: false }
  }
}

/** Writing `to` over `from` takes days back (the RPC clears the later steps): asked first. */
export const erases = (c: Creator, to: Group) => {
  if (to === 'match') return c.status !== 'not_contacted'
  if (to === 'contacted') return !!(c.replied_on || c.interested_on || c.said_no_on || c.code_on || c.streamed_on)
  if (to === 'talking' || to === 'paid') return !!(c.interested_on || c.said_no_on || c.code_on || c.streamed_on)
  return false
}

export type Sort = 'list' | 'days_desc' | 'days_asc'
/** List order = the research list's own order (best match first), as the server sends it. */
export const sortRows = (rows: Creator[], sort: Sort, today: string) => {
  if (sort === 'list') return rows
  const k = (c: Creator) => daysSince(c, today)
  return [...rows].sort((a, b) => {
    const x = k(a)
    const y = k(b)
    if (x === null || y === null) return x === y ? a.id - b.id : x === null ? 1 : -1 // never contacted: always last
    return (sort === 'days_desc' ? y - x : x - y) || a.id - b.id
  })
}
