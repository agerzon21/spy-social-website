/**
 * Marketing on /admin (ADMIN-MARKETING-1215), from public.owner_stats_marketing: how many creators we emailed, what came back, the
 * list of creators with their status, note and fee changed in place, and the active creator codes with what each brought
 * and what we owe. Emails themselves go out from Gmail; no address is ever on this page.
 */
import { useState, type FormEvent } from 'react'
import { STATUSES, STATUS_WORD, platformName, saveCreator, statusDay, type Creator, type CreatorChange, type OutreachStatus, type OwnerMarketing } from '../lib/adminMarketing'
import { dayLabel, langName, pct } from '../lib/adminStats'
import s from './Admin.module.css'

const fmt = (n: number) => n.toLocaleString('en-US')
const usd = (n: number) => `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`
const many = (n: number, one: string, more = `${one}s`) => `${fmt(n)} ${n === 1 ? one : more}`
const short = (n: number) => (n >= 10_000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n))
/** Creators on screen before "Show more", and how many more each tap adds. */
const FIRST = 40
const MORE = 80

type Props = { marketing: OwnerMarketing; mixed: boolean; onSaved: () => void }

const AdminMarketing = ({ marketing: m, mixed, onSaved }: Props) => {
  const o = m.outreach
  const by = (k: OutreachStatus) => o.by_status[k] ?? 0
  const codes = m.codes.filter((c) => mixed || !c.ours)
  const real = m.codes.filter((c) => c.active && !c.ours)
  const viewers = codes.reduce((n, c) => n + c.viewers + (mixed ? c.viewers_test : 0), 0)
  return (
    <>
      <p className={s.tldr}>
        <strong>
          {o.emailed
            ? `${many(o.emailed, 'creator')} emailed so far, ${fmt(o.replied)} replied${o.replied ? ` (${pct(o.replied, o.emailed)})` : ''}.`
            : 'No creator emailed yet.'}
        </strong>{' '}
        {real.length ? `${many(m.codes_active, 'active creator code')}: ${real.slice(0, 4).map((c) => c.name).join(', ')}${real.length > 4 ? ` and ${real.length - 4} more` : ''}.` : 'No active creator code.'}{' '}
        {m.due && m.due_on ? `To pay creators now: ${usd(m.due)}, ${m.overdue ? 'was due' : 'by'} ${dayLabel(m.due_on)}.` : 'Nothing to pay creators now.'}
      </p>
      <div className={s.tiles}>
        <Tile label="Emails sent" n={fmt(o.emailed)} sub={`${fmt(o.emailed_today)} today · ${fmt(o.emailed_7d)} in 7 days${o.followed_up ? ` · ${many(o.followed_up, 'follow-up')}` : ''}`} />
        <Tile label="Replied" n={fmt(o.replied)} sub={o.emailed ? `${pct(o.replied, o.emailed)} of everyone emailed` : 'nobody emailed yet'} />
        <Tile label="Interested" n={fmt(by('interested'))} sub={`more: ${fmt(by('has_code'))} with a code, ${fmt(by('streamed'))} streamed`} />
        <Tile label="Said no" n={fmt(by('said_no'))} sub="never written to again" />
        <Tile label="Bounced" n={fmt(by('bounced'))} sub="the address did not work" />
        <Tile label="Active codes" n={fmt(m.codes_active)} sub={`${many(viewers, 'viewer')} entered one`} />
        <Tile label="To pay now" n={usd(m.due)} sub={m.due && m.due_on ? `${m.overdue ? 'was due' : 'by'} ${dayLabel(m.due_on)}` : 'nothing is due'} />
        <Tile label="Paid to creators" n={usd(m.paid_shares + m.paid_fees)} sub={`${usd(m.paid_shares)} shares · ${usd(m.paid_fees)} flat fees`} />
      </div>
      {o.fees_agreed ? <p className={s.small}>Flat fees agreed with the creators below: {usd(o.fees_agreed)} in all. Type one in Costs & Revenue (line “Creator video”) when you pay it.</p> : null}

      <section className={s.section} aria-labelledby="mk-creators">
        <h2 id="mk-creators" className={s.h2}>
          Creators
        </h2>
        {o.n ? (
          <Creators m={m} onSaved={onSaved} />
        ) : (
          <p className={s.callout}>
            <strong>The list is empty.</strong> Streamers and YouTubers appear here once the outreach list is imported, and again after each batch of emails.
          </p>
        )}
      </section>

      <section className={s.section} aria-labelledby="mk-codes">
        <h2 id="mk-codes" className={s.h2}>
          Active creator codes
        </h2>
        {codes.length ? (
          <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Active creator codes">
            <table className={`${s.table} ${s.ecoTable}`}>
              <thead>
                <tr>
                  <th scope="col">Creator’s code</th>
                  <th scope="col">
                    Viewers<span>entered it</span>
                  </th>
                  <th scope="col">
                    Purchases<span>by them, after it</span>
                  </th>
                  <th scope="col">
                    To pay now<span>due only</span>
                  </th>
                  <th scope="col">
                    Games<span>in their rooms</span>
                  </th>
                  <th scope="col">Last used</th>
                </tr>
              </thead>
              <tbody>
                {codes.map((c) => {
                  const last = mixed ? c.last_use_all : c.last_use
                  return (
                    <tr key={c.code}>
                      <th scope="row" className={s.wrapCell}>
                        {c.name}
                        <span>
                          {c.code} · {c.share_pct}%{c.active ? '' : ' · switched off'}
                          {c.ours ? ' · ours, for tests' : ''}
                        </span>
                      </th>
                      <td>
                        <b>{fmt(c.viewers + (mixed ? c.viewers_test : 0))}</b>
                        {mixed ? <RealTest r={c.viewers} t={c.viewers_test} /> : null}
                      </td>
                      <td>
                        <b>{fmt(c.purchases + (mixed ? c.purchases_test : 0))}</b>
                        {mixed ? <RealTest r={c.purchases} t={c.purchases_test} /> : null}
                        {c.refunds ? <span>{many(c.refunds, 'refund')}</span> : null}
                      </td>
                      <td>
                        <b>{usd(c.due)}</b>
                        {c.due && c.due_on ? <span>{`${c.overdue ? 'was due' : 'by'} ${dayLabel(c.due_on)}`}</span> : null}
                        {c.later ? <span>{usd(c.later)} not due yet</span> : null}
                      </td>
                      <td>{c.games === null ? '–' : fmt(c.games)}</td>
                      <td>{last ? dayLabel(last) : 'not yet'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className={s.muted}>No active creator code.</p>
        )}
        <p className={s.small}>
          {!mixed && m.codes_ours ? `${many(m.codes_ours, 'code')} of our own for tests ${m.codes_ours === 1 ? 'is' : 'are'} left out. ` : ''}
          {mixed ? '' : 'Viewers and purchases are real players only. '}Each account can enter one creator code, once. “To pay now” is the same number as in Costs & Revenue: the one month that is due, with
          unpaid earlier months already in it. Games = finished games in private rooms where the creator’s account is the host.
        </p>
      </section>
      <p className={s.small}>
        Each creator has one status and is counted once. “Replied” counts everyone who answered our email, whatever came after. The day buttons on top do not change this page. Email
        addresses are not here: they stay in your private folder. Days are New York time. Read in {m.ms} ms.
      </p>
    </>
  )
}

const Tile = ({ label, n, sub }: { label: string; n: string; sub: string }) => (
  <div className={s.tile}>
    <span className={s.tileLabel}>{label}</span>
    <b className={s.tileNum}>{n}</b>
    <span className={s.small}>{sub}</span>
  </div>
)
const RealTest = ({ r, t }: { r: number; t: number }) => (
  <span className={s.split}>
    real {fmt(r)} + <span className={s.testPart}>test {fmt(t)}</span>
  </span>
)

const Creators = ({ m, onSaved }: { m: OwnerMarketing; onSaved: () => void }) => {
  const [show, setShow] = useState<OutreachStatus | 'all'>('all')
  const [find, setFind] = useState('')
  const [limit, setLimit] = useState(FIRST)
  const [said, setSaid] = useState<{ ok: boolean; msg: string } | null>(null)
  const by = m.outreach.by_status
  const word = find.trim().toLowerCase()
  // Newest email first, then those not written to yet in the list's own order (best match first).
  const rows = m.creators
    .filter((c) => (show === 'all' || c.status === show) && (!word || `${c.name} ${c.url ?? ''} ${c.code ?? ''} ${c.note}`.toLowerCase().includes(word)))
    .sort((a, b) => (b.emailed_on ?? '').localeCompare(a.emailed_on ?? '') || a.id - b.id)
  const taken = new Set(m.creators.map((c) => c.code))
  const free = m.codes.filter((c) => c.active && !c.ours && !taken.has(c.code)).map((c) => c.code)
  const pick = (k: OutreachStatus | 'all') => {
    setShow(k)
    setLimit(FIRST)
  }
  const save = async (c: Creator, change: CreatorChange, done: string) => {
    setSaid(null)
    const r = await saveCreator(c.id, change)
    setSaid({ ok: r.ok, msg: r.ok ? `Saved: ${c.name}, ${done}.` : `Not saved (${c.name}): ${r.error}.` })
    if (r.ok) onSaved()
    return r.ok
  }
  return (
    <>
      {m.outreach.emailed ? null : (
        <p className={s.callout}>
          <strong>No email sent yet.</strong> {many(m.outreach.n, 'creator')} on the list. After the first batch they move to “Emailed” with the next import; you can also change a status by hand.
        </p>
      )}
      <div className={s.mkFilters} role="group" aria-label="Show creators by status">
        <button type="button" className={s.range} aria-pressed={show === 'all'} onClick={() => pick('all')}>
          All {fmt(m.outreach.n)}
        </button>
        {STATUSES.filter((k) => by[k] || k === show).map((k) => (
          <button key={k} type="button" className={s.range} aria-pressed={show === k} onClick={() => pick(k)}>
            {STATUS_WORD[k]} {fmt(by[k] ?? 0)}
          </button>
        ))}
      </div>
      <input
        className={`${s.input} ${s.mkFind}`}
        type="search"
        placeholder="Find by name, link or note"
        aria-label="Find a creator"
        value={find}
        onChange={(e) => {
          setFind(e.target.value)
          setLimit(FIRST)
        }}
      />
      <p className={said && !said.ok ? s.error : s.small} role="status">
        {said?.msg ?? 'A status saves as soon as you pick it. Fee and note save with their Save button or Enter.'}
      </p>
      {rows.length ? (
        <div className={`${s.tableScroll} ${s.mkBox}`} tabIndex={0} role="region" aria-label="Creators">
          <table className={`${s.table} ${s.mkTable}`}>
            <thead>
              <tr>
                <th scope="col">Creator</th>
                <th scope="col">Status</th>
                <th scope="col">
                  Fee and note<span>a flat fee you agreed to, US$</span>
                </th>
                <th scope="col">
                  Emailed<span>batch</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, limit).map((c) => (
                <Row key={`${c.id}|${c.fee}|${c.note}|${c.url}`} c={c} free={free} save={(change, done) => save(c, change, done)} />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className={s.muted}>No creator fits.</p>
      )}
      {rows.length > limit ? (
        <button type="button" className={s.textBtn} onClick={() => setLimit(limit + MORE)}>
          Show {fmt(Math.min(MORE, rows.length - limit))} more of {fmt(rows.length)}
        </button>
      ) : null}
    </>
  )
}

type RowProps = { c: Creator; free: string[]; save: (change: CreatorChange, done: string) => Promise<boolean> }

const Row = ({ c, free, save }: RowProps) => {
  const [fee, setFee] = useState(c.fee ? String(c.fee) : '')
  const [note, setNote] = useState(c.note)
  const [link, setLink] = useState('')
  const [picking, setPicking] = useState(false) // "Has a code" was picked: which one?
  const [busy, setBusy] = useState(false)
  const [bad, setBad] = useState('')
  const amount = fee.trim() === '' ? 0 : Number(fee.replace(/[$,\s]/g, ''))
  const dirty = note.trim() !== c.note || amount !== c.fee
  const run = async (change: CreatorChange, done: string) => {
    setBusy(true)
    const ok = await save(change, done)
    setBusy(false)
    return ok
  }
  const pickStatus = (to: OutreachStatus) => {
    if (to === 'has_code' && !c.code) {
      setPicking(true)
      return
    }
    setPicking(false)
    if (to !== c.status) run({ status: to }, `now “${STATUS_WORD[to]}”`)
  }
  const pickCode = async (code: string) => {
    if (await run({ code }, code ? `code ${code}` : 'code taken off')) setPicking(false)
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!dirty) return
    if (!(Number.isFinite(amount) && amount >= 0 && amount < 100_000)) {
      setBad('Type a fee like 25 or 49.50.')
      return
    }
    setBad('')
    run({ note: note.trim(), fee: Math.round(amount * 100) / 100 }, 'fee and note')
  }
  const on = statusDay(c)
  const size = [c.avg_viewers != null ? `${fmt(c.avg_viewers)} live viewers` : '', c.followers != null ? `${short(c.followers)} ${c.platform === 'youtube' ? 'subscribers' : 'followers'}` : ''].filter(Boolean)
  return (
    <tr>
      <th scope="row">
        {c.url ? (
          <a className={s.mkLink} href={c.url} target="_blank" rel="noopener noreferrer">
            {c.name}
          </a>
        ) : (
          c.name
        )}
        <span>{[platformName(c.platform), c.language ? langName(c.language) : ''].filter(Boolean).join(' · ')}</span>
        <span>{size.join(' · ')}</span>
        {c.url ? null : (
          <form
            className={s.mkAdd}
            onSubmit={(e) => {
              e.preventDefault()
              if (link.trim()) run({ url: link.trim() }, 'link added')
            }}
          >
            <input className={s.input} placeholder="twitch.tv/name" aria-label={`Channel link of ${c.name}`} value={link} onChange={(e) => setLink(e.target.value)} />
            {link.trim() ? (
              <button type="submit" className={s.saveBtn} disabled={busy}>
                Add
              </button>
            ) : null}
          </form>
        )}
      </th>
      <td>
        <select className={s.input} aria-label={`Status of ${c.name}`} value={picking ? 'has_code' : c.status} disabled={busy} onChange={(e) => pickStatus(e.target.value as OutreachStatus)}>
          {STATUSES.map((k) => (
            <option key={k} value={k}>
              {STATUS_WORD[k]}
            </option>
          ))}
        </select>
        {picking || c.code || c.status === 'has_code' || c.status === 'streamed' ? (
          picking && !free.length ? (
            <span className={s.mkAsk}>
              No free code. Make theirs first, then pick it here.{' '}
              <button type="button" className={s.textBtn} onClick={() => setPicking(false)}>
                OK
              </button>
            </span>
          ) : (
            <select className={`${s.input} ${s.mkCode}`} aria-label={`Creator code of ${c.name}`} value={c.code ?? ''} disabled={busy} onChange={(e) => pickCode(e.target.value)}>
              <option value="">{picking ? 'Which code?' : 'No code'}</option>
              {[...(c.code ? [c.code] : []), ...free].map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          )
        ) : null}
        {on && !picking ? <span>since {dayLabel(on)}</span> : null}
      </td>
      <td>
        <form className={s.mkEdit} onSubmit={submit}>
          <input className={s.input} inputMode="decimal" placeholder="$0" aria-label={`Agreed fee for ${c.name}, US dollars`} value={fee} onChange={(e) => setFee(e.target.value)} />
          <input className={s.input} maxLength={500} placeholder="Note" aria-label={`Note about ${c.name}`} title={note} value={note} onChange={(e) => setNote(e.target.value)} />
          {dirty ? (
            <button type="submit" className={s.saveBtn} disabled={busy}>
              {busy ? 'Saving…' : 'Save'}
            </button>
          ) : null}
        </form>
        {bad ? <span role="alert">{bad}</span> : null}
      </td>
      <td className={c.emailed_on ? undefined : s.mkNotYet}>
        {c.emailed_on ? (
          <>
            <i className={s.mkWord}>Emailed </i>
            {dayLabel(c.emailed_on)}
          </>
        ) : (
          <span>not yet</span>
        )}
        {c.batch ? <span>{c.batch}</span> : null}
        {c.followed_up_on ? <span>follow-up {dayLabel(c.followed_up_on)}</span> : null}
      </td>
    </tr>
  )
}

export default AdminMarketing
