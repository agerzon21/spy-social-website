/**
 * Outreach on /admin (ADMIN-OUTREACH-1224): the owner's tracker for social media outreach to creators. Who is a good match and not
 * written to yet, who has not replied (and is due a follow-up after 7 days), who replied yes, who wants to be paid, who said no,
 * who went live. Read from the same RPC as Marketing (public.owner_stats_marketing); each change is one call of
 * public.owner_outreach_set. The status mapping and what each call does are in lib/adminOutreach.ts. No email address on this page.
 */
import { useEffect, useRef, useState } from 'react'
import { platformName, saveCreator, type Creator, type CreatorChange, type OwnerMarketing } from '../lib/adminMarketing'
import {
  FOLLOW_UP_DAYS,
  GROUPS,
  NOTE_MAX,
  changeFor,
  cleanNote,
  daysSince,
  erases,
  followUpDue,
  groupLabel,
  groupOf,
  lastContact,
  lastReply,
  looksLikeEmail,
  nextStep,
  skipNote,
  sortRows,
  unskipNote,
  type Group,
  type Sort,
} from '../lib/adminOutreach'
import { dayLabel, langName } from '../lib/adminStats'
import a from './Admin.module.css'
import s from './AdminOutreach.module.css'

const fmt = (n: number) => n.toLocaleString('en-US')
const usd = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`
const short = (n: number) => (n >= 10_000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n))
const days = (n: number) => (n === 0 ? 'today' : n === 1 ? '1 day ago' : `${fmt(n)} days ago`)
/** Creators on screen before "Show more", and how many more each tap adds. */
const FIRST = 100
const MORE = 100

type Filter = Group | 'due' | 'all'
/** The six statuses the owner moves a creator between (Skipped is its own button). */
const MOVES = GROUPS.filter((g) => g.id !== 'skipped')
const DOT: Record<Group, string> = { match: s.gMatch, skipped: s.gSkipped, contacted: s.gContacted, talking: s.gTalking, paid: s.gPaid, yes: s.gYes, no: s.gNo, live: s.gLive }

type Props = { marketing: OwnerMarketing; onSaved: () => void | Promise<void> }

const AdminOutreach = ({ marketing: m, onSaved }: Props) => {
  const today = m.today
  const [filter, setFilter] = useState<Filter>('all')
  const [find, setFind] = useState('')
  const [sort, setSort] = useState<Sort>('list')
  const [limit, setLimit] = useState(FIRST)

  const count: Record<Filter, number> = { all: m.creators.length, due: 0, match: 0, skipped: 0, contacted: 0, talking: 0, paid: 0, yes: 0, no: 0, live: 0 }
  let bounced = 0
  for (const c of m.creators) {
    count[groupOf(c)] += 1
    if (followUpDue(c, today)) count.due += 1
    if (c.status === 'bounced') bounced += 1
  }

  const pick = (f: Filter) => {
    setFilter(filter === f ? 'all' : f)
    setLimit(FIRST)
  }
  const word = find.trim().toLowerCase()
  const rows = sortRows(
    m.creators.filter(
      (c) =>
        (filter === 'all' || (filter === 'due' ? followUpDue(c, today) : groupOf(c) === filter)) &&
        (!word || `${c.name} ${c.url ?? ''} ${c.code ?? ''}`.toLowerCase().includes(word)),
    ),
    sort,
    today,
  )

  if (!m.creators.length) {
    return (
      <p className={a.callout}>
        <strong>The outreach list is empty.</strong> Creators appear here once the list is imported.
      </p>
    )
  }

  return (
    <>
      <p className={a.tldr}>
        <strong>
          {fmt(count.match)} good {count.match === 1 ? 'match' : 'matches'} to write to, {fmt(count.contacted)} waiting on a reply
          {count.due ? ` (${fmt(count.due)} due a follow-up)` : ''}.
        </strong>{' '}
        {fmt(count.yes)} said yes, {fmt(count.talking)} still talking, {fmt(count.paid)} {count.paid === 1 ? 'wants' : 'want'} to be paid, {fmt(count.no)} said no, {fmt(count.live)} went live.
      </p>

      <div className={s.cards} role="group" aria-label="Show creators by status">
        {MOVES.map((g) => (
          <button key={g.id} type="button" className={`${s.card} ${DOT[g.id]}`} aria-pressed={filter === g.id} onClick={() => pick(g.id)}>
            <span className={s.cardLabel}>{g.label}</span>
            <b className={s.cardNum}>{fmt(count[g.id])}</b>
            <span className={s.cardSub}>{g.id === 'contacted' && bounced ? `${g.blurb}; ${fmt(bounced)} bounced` : g.blurb}</span>
          </button>
        ))}
        <button type="button" className={`${s.card} ${s.cardDue}`} aria-pressed={filter === 'due'} onClick={() => pick('due')}>
          <span className={s.cardLabel}>Follow-up due</span>
          <b className={s.cardNum}>{fmt(count.due)}</b>
          <span className={s.cardSub}>no reply for {FOLLOW_UP_DAYS}+ days</span>
        </button>
        <button type="button" className={`${s.card} ${s.cardQuiet} ${DOT.skipped}`} aria-pressed={filter === 'skipped'} onClick={() => pick('skipped')}>
          <span className={s.cardLabel}>Skipped</span>
          <b className={s.cardNum}>{fmt(count.skipped)}</b>
          <span className={s.cardSub}>we chose not to email</span>
        </button>
      </div>

      <div className={s.toolbar}>
        <button type="button" className={s.btn} aria-pressed={filter === 'all'} onClick={() => pick('all')}>
          All {fmt(count.all)}
        </button>
        <input
          className={`${a.input} ${s.find}`}
          type="search"
          placeholder="Search name or channel"
          aria-label="Search creators by name or channel"
          value={find}
          onChange={(e) => {
            setFind(e.target.value)
            setLimit(FIRST)
          }}
        />
        <label className={s.sortLabel}>
          Sort
          <select className={`${a.input} ${s.sort}`} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="list">List order (best match first)</option>
            <option value="days_desc">Days since contact: most first</option>
            <option value="days_asc">Days since contact: fewest first</option>
          </select>
        </label>
        <span className={s.showing} role="status">
          {filter === 'all' && !word ? `${fmt(rows.length)} creators` : `${fmt(rows.length)} of ${fmt(count.all)}${filter !== 'all' ? ` · ${filter === 'due' ? 'Follow-up due' : groupLabel(filter)}` : ''}`}
        </span>
      </div>

      {rows.length ? (
        <div className={s.box}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Creator · size</th>
                <th scope="col">Status</th>
                <th scope="col" aria-sort={sort === 'list' ? 'none' : sort === 'days_desc' ? 'descending' : 'ascending'}>
                  <button type="button" className={s.sortBtn} onClick={() => setSort(sort === 'days_desc' ? 'days_asc' : 'days_desc')} title="Sort by days since contact">
                    Contacted · last reply {sort === 'days_desc' ? '↓' : sort === 'days_asc' ? '↑' : '↕'}
                  </button>
                </th>
                <th scope="col">Next step</th>
                <th scope="col">Note</th>
                <th scope="col">Change status</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, limit).map((c) => (
                <Row key={c.id} c={c} today={today} onSaved={onSaved} />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className={a.muted}>No creator fits. {filter !== 'all' || word ? 'Tap “All” or clear the search.' : ''}</p>
      )}
      {rows.length > limit ? (
        <button type="button" className={`${s.btn} ${s.moreBtn}`} onClick={() => setLimit(limit + MORE)}>
          Show {fmt(Math.min(MORE, rows.length - limit))} more of {fmt(rows.length)}
        </button>
      ) : null}
      <p className={a.small}>
        A status button saves at once. “Wants paid” puts “Wants paid:” in front of the note and asks for the amount they named (leave it blank when they named none); “Talking” takes it off. Moving a creator back (to Good match, or to No reply
        after an answer) clears the later dates, so it asks first. Follow-up due = no reply {FOLLOW_UP_DAYS} days or more after the email or the last follow-up. Creator codes are
        given in the Marketing tab. Days are New York time. Email addresses never appear here.
      </p>
    </>
  )
}

type RowProps = { c: Creator; today: string; onSaved: () => void | Promise<void> }

const Row = ({ c, today, onSaved }: RowProps) => {
  const g = groupOf(c)
  const [mode, setMode] = useState<null | 'fee' | 'note'>(null)
  const [fee, setFee] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const noteBox = useRef<HTMLTextAreaElement>(null)
  const feeBox = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (mode === 'note') noteBox.current?.focus()
    if (mode === 'fee') feeBox.current?.focus()
  }, [mode])

  const run = async (change: CreatorChange, done: string) => {
    setBusy(true)
    setMsg(null)
    const r = await saveCreator(c.id, change)
    if (r.ok) {
      setMode(null)
      await onSaved()
    }
    setBusy(false)
    setMsg(r.ok ? { ok: true, text: `Saved: ${done}.` } : { ok: false, text: `Not saved: ${r.error}.` })
  }

  const move = (to: Exclude<Group, 'skipped'>) => {
    if (to === 'paid') {
      setFee(c.fee ? String(c.fee) : '')
      setMode('fee')
      setMsg(null)
      return
    }
    if (to === g) return
    if (erases(c, to) && !window.confirm(`Move ${c.name} back to “${groupLabel(to)}”? This clears their later dates (${to === 'match' ? 'the email day and replies' : to === 'contacted' ? 'the reply days' : 'yes, no, code and stream days'}).`)) return
    if (to === 'talking' && c.fee > 0 && !window.confirm(`Move ${c.name} to “${groupLabel(to)}”? This also sets their ${usd(c.fee)} fee to $0.`)) return
    send(changeFor(c, to), `now “${groupLabel(to)}”`)
  }

  /** One status button's call (lib/adminOutreach: changeFor), or its error. */
  const send = (ch: CreatorChange | { error: string }, done: string) => {
    if ('error' in ch) {
      setMsg({ ok: false, text: ch.error })
      return
    }
    if (!Object.keys(ch).length) {
      setMode(null)
      return
    }
    run(ch, done)
  }

  const saveFee = (e: { preventDefault: () => void }) => {
    e.preventDefault()
    const t = fee.trim().replace(/[$,\s]/g, '')
    const amount = t === '' ? undefined : Number(t)
    if (amount !== undefined && !(Number.isFinite(amount) && amount >= 0 && amount < 100_000 && Math.round(amount * 100) === amount * 100)) {
      setMsg({ ok: false, text: 'Type an amount like 50 or 49.50, or leave it blank.' })
      return
    }
    if (g !== 'paid' && erases(c, 'paid') && !window.confirm(`Move ${c.name} back to “${groupLabel('paid')}”? This clears their later dates (yes, no, code and stream days).`)) return
    send(changeFor(c, 'paid', amount), amount ? `wants paid, ${usd(amount)}` : 'wants paid')
  }

  const saveNote = (e: { preventDefault: () => void }) => {
    e.preventDefault()
    const n = cleanNote(note)
    if (looksLikeEmail(n)) {
      setMsg({ ok: false, text: 'No email addresses in notes; they stay in your private folder.' })
      return
    }
    if (n.length > NOTE_MAX) {
      setMsg({ ok: false, text: `At most ${NOTE_MAX} characters.` })
      return
    }
    if (n === c.note) {
      setMode(null)
      return
    }
    run({ note: n }, 'note')
  }

  const skip = () => {
    const n = skipNote(c.note)
    if (n === null) {
      setMsg({ ok: false, text: `The note is too long to add “Skipped: ”; shorten it first.` })
      return
    }
    run({ note: n }, 'skipped')
  }

  const due = followUpDue(c, today)
  const since = daysSince(c, today)
  const contact = lastContact(c)
  const reply = lastReply(c)
  const step = nextStep(c, today)
  const plat = platformName(c.platform) || 'Other'
  const size = [
    c.followers != null ? `${short(c.followers)} ${c.platform === 'youtube' ? 'subscribers' : 'followers'}` : '',
    c.avg_viewers != null ? `${fmt(c.avg_viewers)} avg viewers` : '',
  ].filter(Boolean)

  return (
    <tr className={due ? s.rowDue : undefined}>
      <th scope="row" className={s.who}>
        <span className={s.name}>{c.name}</span>
        <span className={s.meta}>
          {c.url ? (
            <a className={s.chan} href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} on ${plat} (opens a new tab)`}>
              {plat} ↗
            </a>
          ) : (
            <span className={s.noLink}>{plat}, no link yet</span>
          )}
          {c.language ? <span>{langName(c.language)}</span> : null}
        </span>
        {size.length ? <span className={s.size}>{size.join(' · ')}</span> : null}
      </th>
      <td data-label="Status" className={s.statusCell}>
        <span className={`${s.pill} ${DOT[g]}`}>{groupLabel(g)}</span>
        <span className={s.tags}>
          {c.status === 'bounced' ? <span className={s.tag}>bounced</span> : null}
          {due ? <span className={`${s.tag} ${s.tagDue}`}>follow-up due</span> : null}
          {c.fee > 0 ? <span className={s.tag}>{usd(c.fee)}{g === 'paid' ? ' asked' : ' fee'}</span> : null}
          {c.code ? <span className={`${s.tag} ${s.tagCode}`}>code {c.code}</span> : null}
        </span>
      </td>
      <td data-label="Contacted · last reply" className={s.dayCell}>
        {contact && since !== null ? (
          <>
            <b className={s.line}>{days(since)}</b>
            {c.emailed_on ? <span className={`${s.line} ${s.dim}`}>emailed {dayLabel(c.emailed_on)}</span> : null}
            {c.followed_up_on ? <span className={`${s.line} ${s.dim}`}>follow-up {dayLabel(c.followed_up_on)}</span> : null}
          </>
        ) : (
          <span className={`${s.line} ${s.dim}`}>not contacted</span>
        )}
        {reply ? (
          <span className={s.reply}>
            {reply.word} <span className={s.dim}>{dayLabel(reply.on)}</span>
          </span>
        ) : null}
      </td>
      <td data-label="Next step" className={`${s.stepCell} ${step.soon ? s.stepSoon : ''}`}>
        {step.text}
      </td>
      <td data-label="Note" className={s.noteCell}>
        {mode === 'note' ? (
          <form className={s.noteForm} onSubmit={saveNote}>
            <textarea
              ref={noteBox}
              className={`${a.input} ${s.noteInput}`}
              rows={3}
              maxLength={NOTE_MAX + 40}
              aria-label={`Note about ${c.name}`}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setMode(null)
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) saveNote(e)
              }}
            />
            <span className={`${s.counter} ${cleanNote(note).length > NOTE_MAX ? s.over : ''}`}>
              {cleanNote(note).length}/{NOTE_MAX}
            </span>
            <span className={s.formBtns}>
              <button type="submit" className={`${s.btn} ${s.btnMain}`} disabled={busy}>
                {busy ? 'Saving…' : 'Save note'}
              </button>
              <button type="button" className={s.btn} onClick={() => setMode(null)} disabled={busy}>
                Cancel
              </button>
            </span>
          </form>
        ) : (
          <>
            {c.note ? (
              <span className={s.note} title={c.note}>
                {c.note}
              </span>
            ) : null}
            <button
              type="button"
              className={`${s.btn} ${s.btnSmall}`}
              onClick={() => {
                setNote(c.note)
                setMode('note')
                setMsg(null)
              }}
            >
              {c.note ? 'Edit note' : 'Add note'}
            </button>
          </>
        )}
      </td>
      <td data-label="Change status" className={s.actCell}>
        <div className={s.moves} role="group" aria-label={`Status of ${c.name}`}>
          {MOVES.map((x) => (
            <button
              key={x.id}
              type="button"
              className={`${s.move} ${DOT[x.id]}`}
              aria-pressed={g === x.id}
              disabled={busy}
              title={g === x.id && x.id !== 'paid' ? `Already “${x.label}”` : x.label}
              onClick={() => move(x.id as Exclude<Group, 'skipped'>)}
            >
              {x.short}
            </button>
          ))}
        </div>
        {g === 'match' ? (
          <button type="button" className={`${s.btn} ${s.btnSmall} ${s.skipBtn}`} disabled={busy} onClick={skip}>
            Skip
          </button>
        ) : g === 'skipped' ? (
          <button type="button" className={`${s.btn} ${s.btnSmall} ${s.skipBtn}`} disabled={busy} onClick={() => run({ note: unskipNote(c.note) }, 'back to Good match')}>
            Un-skip
          </button>
        ) : null}
        {mode === 'fee' ? (
          <form className={s.feeForm} onSubmit={saveFee}>
            <label className={s.feeLabel}>
              Amount they asked, US$ (optional)
              <input
                ref={feeBox}
                className={`${a.input} ${s.feeInput}`}
                inputMode="decimal"
                placeholder="e.g. 150"
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setMode(null)
                }}
              />
            </label>
            <span className={s.formBtns}>
              <button type="submit" className={`${s.btn} ${s.btnMain}`} disabled={busy}>
                {busy ? 'Saving…' : g === 'paid' ? 'Save amount' : 'Save: wants paid'}
              </button>
              <button type="button" className={s.btn} onClick={() => setMode(null)} disabled={busy}>
                Cancel
              </button>
            </span>
          </form>
        ) : null}
        {msg ? (
          <span className={msg.ok ? s.ok : s.bad} role={msg.ok ? 'status' : 'alert'}>
            {msg.text}
          </span>
        ) : null}
      </td>
    </tr>
  )
}

export default AdminOutreach
