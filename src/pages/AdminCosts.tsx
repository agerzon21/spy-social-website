/**
 * Costs & Revenue on /admin (ADMIN-HUB-1214 parts 3 and 4), from public.owner_stats_costs: this month against the ceiling,
 * month by month with revenue after refunds, creators' shares and net, what creators are owed, every line (fixed / variable / one time) with where its number comes from, where to trim
 * first, and the owner's form for a month's real invoice amounts. Dollars only.
 */
import { useState, type FormEvent } from 'react'
import { BASIS_WORD, KIND_WORD, saveCostEntry, serviceKey, type Basis, type CostLine, type CreatorsOwed, type OwnerCosts } from '../lib/adminCosts'
import { dayLabel } from '../lib/adminStats'
import s from './Admin.module.css'

const usd = (n: number | null | undefined) => `$${(n ?? 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const usd0 = (n: number | null | undefined) => `$${Math.round(n ?? 0).toLocaleString('en-US')}`
const signed = (n: number) => `${n < 0 ? '−' : ''}${usd(Math.abs(n))}`
const signed0 = (n: number) => `${Math.round(n) < 0 ? '−' : ''}${usd0(Math.abs(n))}`
/** "2 refunds", or what it is when a store gave more refunds back than it took. */
const refundsWord = (n: number) => (n < 0 ? `${-n} refund${n === -1 ? '' : 's'} reversed` : `${n} refund${n === 1 ? '' : 's'}`)
const monthName = (m: string, long = false) =>
  new Date(`${m}T12:00:00Z`).toLocaleDateString('en-US', { month: long ? 'long' : 'short', year: 'numeric', timeZone: 'UTC' })
/** A booked database change, New York time. */
const et = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleString('en-US', { timeZone: 'America/New_York', ...o })
const etDay = (iso: string) => et(iso, { weekday: 'short', month: 'short', day: 'numeric' })
const etTime = (iso: string) => et(iso, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
const etMonth = (iso: string) => `${et(iso, { year: 'numeric' })}-${et(iso, { month: '2-digit' })}-01`
const KINDS = ['fixed', 'variable', 'one_time'] as const

const Tag = ({ b }: { b: Basis | null | undefined }) =>
  b && b !== 'none' ? <span className={`${s.tag} ${b === 'estimate' || b === 'mixed' ? s.tagEst : ''} ${b === 'invoice' || b === 'provider' ? s.tagExact : ''}`}>{BASIS_WORD[b]}</span> : null

type Props = { costs: OwnerCosts; onSaved: () => void }

const AdminCosts = ({ costs: c, onSaved }: Props) => {
  const tm = c.this_month
  const soFar = tm.so_far ?? 0
  const rest = tm.rest ?? 0
  const end = soFar + rest
  const over = end - c.ceiling
  const cur = c.months.find((m) => m.month === c.month)
  const months = [...c.months].reverse()
  const w = (n: number) => `${Math.min(100, (100 * n) / Math.max(c.ceiling, end))}%`
  // The booked database changes of this month: counted in the estimate, with the same month at today's size beside it.
  const same = tm.rest_same_size == null ? null : soFar + tm.rest_same_size
  const steps = c.booked.filter((b) => etMonth(b.at) === c.month)
  const left = c.days_in_month - Number(c.today.slice(8, 10))
  // Refunds and creators (part 4). Without them the page is as it was with part 3.
  const cr = c.creators
  const unpriced = c.months.reduce((n, m) => n + (m.unpriced ?? 0), 0)
  return (
    <>
      <p className={s.tldr}>
        <strong>
          {monthName(c.month, true)}: {usd0(soFar)} so far, about {usd0(rest)} more by the end of the month, so about {usd0(end)}.
        </strong>{' '}
        That is {over > 0 ? `${usd0(over)} over` : `${usd0(-over)} under`} the {usd0(c.ceiling)} ceiling. Revenue this month: {signed0(cur?.proceeds ?? 0)} after the
        stores’ cut{cr ? ' and refunds' : ''}.{cr?.due ? ` Owed to creators now: ${usd(cr.due)}.` : ''}{tm.one_time ? ` One-time payments on top: ${usd0(tm.one_time)}.` : ''}
        {c.size ? ` The database is on ${c.size.name}, ${usd(c.size.usd_day)} a day.` : ''}
      </p>
      {same != null && steps.length ? (
        <p>
          Counted as booked: the database goes to{' '}
          {steps.map((b) => `${b.size} ${b.waiting ? `(was due ${etTime(b.at)}, not confirmed yet)` : `on ${etDay(b.at)}`}`).join(', then to ')}. If it stayed on{' '}
          {c.size?.name ?? 'today’s size'} all month: <strong>about {usd0(same)}</strong>.
        </p>
      ) : null}
      {c.booked_bad ? (
        <p className={s.callout}>
          {c.booked_bad} {c.booked_bad === 1 ? 'entry' : 'entries'} in the list of booked database changes can’t be read and {c.booked_bad === 1 ? 'is' : 'are'} not counted.
        </p>
      ) : null}
      <div className={s.meter} role="img" aria-label={`${usd0(soFar)} so far, about ${usd0(end)} by the end of the month, ceiling ${usd0(c.ceiling)}`}>
        <span className={s.meterEnd} style={{ width: w(end) }} />
        <span className={s.meterNow} style={{ width: w(soFar) }} />
        <i style={{ insetInlineStart: w(c.ceiling) }} />
      </div>
      <p className={s.small}>
        Solid = so far, with this month’s plans in full. Pale = the rest of the month. Line = the {usd0(c.ceiling)} ceiling. {left} {left === 1 ? 'day' : 'days'} left.
      </p>
      <div className={s.tiles}>
        <div className={s.tile}>
          <span className={s.tileLabel}>So far</span>
          <b className={s.tileNum}>{usd0(soFar)}</b>
          <span className={s.small}>plans in full, use to date</span>
        </div>
        <div className={s.tile}>
          <span className={s.tileLabel}>Rest of the month</span>
          <b className={s.tileNum}>~{usd0(rest)}</b>
          <span className={s.small}>{same != null ? 'database as booked' : 'database at today’s size'}, other use at the last 7 days’ pace</span>
        </div>
        <div className={s.tile}>
          <span className={s.tileLabel}>Month end</span>
          <b className={s.tileNum}>~{usd0(end)}</b>
          <span className={s.small}>
            {over > 0 ? 'over' : 'under'} {usd0(c.ceiling)} by {usd0(Math.abs(over))}
            {same != null ? `; ~${usd0(same)} if the database stays on ${c.size?.name ?? 'today’s size'}` : ''}
          </span>
        </div>
        <div className={s.tile}>
          <span className={s.tileLabel}>Revenue</span>
          <b className={s.tileNum}>{signed0(cur?.proceeds ?? 0)}</b>
          <span className={s.small}>
            {cur?.sales ?? 0} store sales this month{cr ? `, ${refundsWord(cur?.refunds ?? 0)}` : ''}
          </span>
        </div>
      </div>

      <section className={s.section} aria-labelledby="co-months">
        <h2 id="co-months" className={s.h2}>
          Month by month
        </h2>
        <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Costs and revenue by month">
          <table className={`${s.table} ${s.ecoTable}`}>
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col">
                  Running costs<span>fixed + variable</span>
                </th>
                <th scope="col">
                  Revenue<span>{cr ? 'after cut and refunds' : 'after the stores’ cut'}</span>
                </th>
                <th scope="col">
                  Net<span>{cr ? 'less creators, running' : 'revenue − running'}</span>
                </th>
                <th scope="col">
                  One time<span>creators, fees</span>
                </th>
                <th scope="col">
                  Net, all in<span>with one-time</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {months.map((m) => (
                <tr key={m.month}>
                  <th scope="row">
                    {monthName(m.month)}
                    {m.month === c.month ? <span>so far, plans in full</span> : null}
                  </th>
                  <td>
                    <b>{usd(m.running)}</b>
                    <span>
                      {m.invoiced ? `${usd(m.invoiced)} from invoices · ` : ''}
                      {usd(m.fixed)} fixed · {usd(m.variable)} variable
                    </span>
                  </td>
                  <td>
                    <b>{signed(m.proceeds)}</b>
                    <span>
                      {m.sales} {m.sales === 1 ? 'sale' : 'sales'}
                      {m.cut_estimated ? ', cut estimated' : ''}
                    </span>
                    {cr ? (
                      <span>
                        {refundsWord(m.refunds ?? 0)}
                        {m.refunds_usd ? ` ${signed(-m.refunds_usd)}` : ''}
                      </span>
                    ) : null}
                  </td>
                  <td>
                    <b>{signed(m.net)}</b>
                    {cr ? <span>creators {signed(-(m.creators_earned ?? 0))}</span> : null}
                  </td>
                  <td>{usd(m.one_time)}</td>
                  <td>
                    <b>{signed(m.net_all_in)}</b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.small}>
          A month = the days of use in New York time; a typed invoice total replaces that service’s lines for its month (Supabase bills the 3rd to the 3rd, so
          its invoice goes in the month it mostly covers). Revenue = production store sales; until the stores report their cut it is taken as 15%.
          {cr
            ? ' A refund or chargeback comes off in the month the money went back, not the month of the sale. A creator’s share comes off net in the month it was earned, so paying it later changes nothing here; it is not part of the ceiling.'
            : ''}
        </p>
        {unpriced ? (
          <p className={s.callout}>
            {unpriced} store {unpriced === 1 ? 'event' : 'events'} came without a price and {unpriced === 1 ? 'counts' : 'count'} as $0: the real revenue differs a little.
          </p>
        ) : null}
      </section>

      {cr ? <Creators owed={cr} months={months.map((m) => m.month)} /> : null}

      <section className={s.section} aria-labelledby="co-lines">
        <h2 id="co-lines" className={s.h2}>
          Every line
        </h2>
        {KINDS.map((k) => (
          <Lines key={k} kind={k} lines={c.lines.filter((l) => l.kind === k)} months={c.months} current={c.month} restLines={tm.rest_lines ?? {}} />
        ))}
        <p className={s.small}>
          <b>From the provider</b> = the provider’s own billing numbers (once its key is added). <b>From invoice</b> = typed in from a bill below. <b>Plan price</b> =
          a fixed price read from a bill or the plan’s page (the source says which). <b>Measured</b> = our own readings (database size by the hour, our AI
          meters). <b>From our notes</b> = totals from our cost notes. <b>Estimate</b> = never read from a bill. Claude’s own accounts are not in any of it.
        </p>
      </section>

      <div className={`${s.cards} ${s.section}`}>
        <section className={s.card} aria-labelledby="co-trim">
          <h3 id="co-trim" className={s.cardTitle}>
            Where to trim first
          </h3>
          {c.trim.length ? (
            <ol className={s.trim}>
              {c.trim.map((t) => (
                <li key={t.what}>
                  <div className={s.stepHead}>
                    <span>{t.what}</span>
                    <span className={s.stepNum}>~{usd0(t.usd)} a month</span>
                  </div>
                  <p className={s.small}>
                    {t.booked ? <b>Booked for {etTime(t.booked)} ET. </b> : null}
                    {t.note}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className={s.muted}>Nothing worth more than 50 cents a month.</p>
          )}
          <p className={s.small}>The two database steps are alternatives, not a sum (Small saves more, Medium comes first). One without a booked date needs its own word.</p>
        </section>
        <section className={s.card} aria-labelledby="co-exact">
          <h3 id="co-exact" className={s.cardTitle}>
            How exact this is
          </h3>
          <dl className={s.facts}>
            <dt>Days kept so far</dt>
            <dd>{c.kept.days}</dd>
            <dt className={s.factSub}>from · to</dt>
            <dd className={s.factSub}>{c.kept.first && c.kept.last ? `${dayLabel(c.kept.first)} · ${dayLabel(c.kept.last)}` : '–'}</dd>
            <dt>OpenAI from its own billing</dt>
            <dd>{c.kept.provider_last?.openai ? `to ${dayLabel(c.kept.provider_last.openai)}` : c.kept.external ? 'waiting' : 'needs its key'}</dd>
            <dt>Vercel from its own billing</dt>
            <dd>{c.kept.provider_last?.vercel ? `to ${dayLabel(c.kept.provider_last.vercel)}` : c.kept.external ? 'waiting' : 'needs its key'}</dd>
            <dt>Supabase, Expo, Resend, Apple</dt>
            <dd>type the invoice</dd>
          </dl>
          <p className={s.small}>A day is written the morning after and kept for good; nothing in this history can be deleted.</p>
        </section>
      </div>

      <EntryForm costs={c} onSaved={onSaved} />
    </>
  )
}

/** What each creator is owed. "Pay now" comes from the one month that is due, with any unpaid earlier months already in it. */
const Creators = ({ owed: o, months }: { owed: CreatorsOwed; months: string[] }) => (
  <section className={s.section} aria-labelledby="co-creators">
    <h2 id="co-creators" className={s.h2}>
      Owed to creators
    </h2>
    {o.rows.length ? (
      <>
        <p className={s.owed}>
          <strong>
            {o.due && o.due_on ? `To pay now: ${usd(o.due)}, ${o.overdue ? 'was due' : 'by'} ${dayLabel(o.due_on)}.` : 'Nothing to pay now.'}
          </strong>{' '}
          Not due yet: {signed(o.later)}. Earned in all {signed(o.earned)}, paid {usd(o.paid)}.
        </p>
        <div className={s.tableScroll} tabIndex={0} role="region" aria-label="What each creator is owed">
          <table className={`${s.table} ${s.ecoTable}`}>
            <thead>
              <tr>
                <th scope="col">Creator’s code</th>
                <th scope="col">
                  Pay now<span>the whole amount due</span>
                </th>
                <th scope="col">Not due yet</th>
                <th scope="col">Paid so far</th>
                {months.map((m) => (
                  <th scope="col" key={m}>
                    {monthName(m)}
                    <span>earned</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {o.rows.map((r) => (
                <tr key={r.code}>
                  <th scope="row">{r.code}</th>
                  <td>
                    <b>{usd(r.due)}</b>
                    {r.due && r.due_on ? <span>{`${r.overdue ? 'was due' : 'by'} ${dayLabel(r.due_on)}`}</span> : null}
                  </td>
                  <td>{signed(r.later)}</td>
                  <td>{usd(r.paid)}</td>
                  {months.map((m) => (
                    <td key={m}>{signed(r.by_month[m]?.earned ?? 0)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ) : (
      <p>
        <strong>Nothing owed.</strong> No creator’s code has brought a sale yet.
      </p>
    )}
    <p className={s.small}>
      The same numbers as each creator’s own page. A month is due 14 days after it ends; under {usd0(o.min)} waits for the next month, and unpaid months are already inside “Pay now”. “Not
      due yet” = the month still running and amounts under {usd0(o.min)}; below zero, a refund came after the payout and comes off the next one. Months here end at midnight UTC, as on the creators’ pages.
    </p>
  </section>
)

const Lines = ({ kind, lines, months, current, restLines }: { kind: (typeof KINDS)[number]; lines: CostLine[]; months: OwnerCosts['months']; current: string; restLines: Record<string, number> }) => {
  const shown = lines.filter((l) => l.by_month || l.usd_month)
  if (!shown.length) return null
  const ms = [...months].reverse().map((m) => m.month)
  // A typed whole-invoice total replaces its service's lines for that month: they are shown, but marked and not added.
  const inInvoice = (m: string, service: string) => !!months.find((x) => x.month === m)?.services?.[service]?.total
  return (
    <>
      <h3 className={s.cardTitle}>{KIND_WORD[kind]}</h3>
      <div className={`${s.tableScroll} ${s.linesBox}`} tabIndex={0} role="region" aria-label={KIND_WORD[kind]}>
        <table className={`${s.table} ${s.ecoTable}`}>
          <thead>
            <tr>
              <th scope="col">Line</th>
              {ms.map((m) => (
                <th scope="col" key={m}>
                  {monthName(m)}
                  {m === current ? <span>so far · rest</span> : null}
                </th>
              ))}
              {kind === 'fixed' ? (
                <th scope="col">
                  Price<span>a month</span>
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {shown.map((l) => (
              <tr key={l.key}>
                <th scope="row" className={s.wrapCell}>
                  {l.label}
                  <span>{l.note}</span>
                  {l.source ? <span>Source: {l.source}</span> : null}
                </th>
                {ms.map((m) => {
                  const v = l.by_month?.[m]
                  return (
                    <td key={m}>
                      {v && inInvoice(m, l.service) ? (
                        <span className={s.covered}>
                          <del>{usd(v.usd)}</del> in the invoice
                        </span>
                      ) : v ? (
                        <>
                          <b>{usd(v.usd)}</b>
                          {m === current && restLines[l.key] ? <span>+ {usd(restLines[l.key])}</span> : null}
                          <span>
                            <Tag b={v.basis} />
                          </span>
                        </>
                      ) : (
                        <span>–</span>
                      )}
                    </td>
                  )
                })}
                {kind === 'fixed' ? <td>{l.usd_month != null ? usd(l.usd_month) : '–'}</td> : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

const EntryForm = ({ costs: c, onSaved }: Props) => {
  const months = [...c.months].reverse().map((m) => m.month)
  const services = [...new Set(c.lines.map((l) => l.service))]
  const [month, setMonth] = useState(months[1] ?? months[0])
  const [item, setItem] = useState(serviceKey('Supabase'))
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [state, setState] = useState<{ busy: boolean; msg: string; ok: boolean }>({ busy: false, msg: '', ok: false })
  const label = (k: string) => (k.endsWith(':total') ? `${services.find((x) => serviceKey(x) === k) ?? k}: whole invoice` : c.lines.find((l) => l.key === k)?.label ?? k)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const v = amount.trim() === '' ? null : Number(amount.replace(/[$,\s]/g, ''))
    if (v !== null && !(Number.isFinite(v) && v >= 0 && v < 100000)) {
      setState({ busy: false, msg: 'Type an amount like 168.91, or leave it empty to take an earlier one back.', ok: false })
      return
    }
    setState({ busy: true, msg: '', ok: false })
    const r = await saveCostEntry(month, item, v === null ? null : Math.round(v * 100) / 100, note.trim())
    setState({ busy: false, ok: r.ok, msg: r.ok ? `Saved: ${label(item)}, ${monthName(month)}, ${v === null ? 'taken back' : usd(v)}.` : `Not saved: ${r.error}` })
    if (r.ok) {
      setAmount('')
      setNote('')
      onSaved()
    }
  }
  return (
    <section className={`${s.section} ${s.card}`} aria-labelledby="co-form">
      <h3 id="co-form" className={s.cardTitle}>
        Type a month’s invoice
      </h3>
      <p className={s.small}>
        From the bill: the whole invoice of a service (two in one month: type their sum), or one line. It replaces our reading for that month and stays in the history; a newer amount wins, an
        empty amount takes the last one back.
      </p>
      <form className={s.entryForm} onSubmit={submit}>
        <label className={s.label}>
          Month
          <select className={s.input} value={month} onChange={(e) => setMonth(e.target.value)}>
            {months.map((m) => (
              <option key={m} value={m}>
                {monthName(m, true)}
              </option>
            ))}
          </select>
        </label>
        <label className={s.label}>
          What
          <select className={s.input} value={item} onChange={(e) => setItem(e.target.value)}>
            <optgroup label="Whole invoice">
              {services.map((x) => (
                <option key={x} value={serviceKey(x)}>
                  {x}
                </option>
              ))}
            </optgroup>
            {KINDS.map((k) => (
              <optgroup key={k} label={KIND_WORD[k]}>
                {c.lines
                  .filter((l) => l.kind === k)
                  .map((l) => (
                    <option key={l.key} value={l.key}>
                      {l.label}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label className={s.label}>
          Amount, US$ with tax
          <input className={s.input} inputMode="decimal" placeholder="168.91" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label className={s.label}>
          Note
          <input className={s.input} maxLength={200} placeholder="Invoice of Jan 3" value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <button type="submit" className={s.saveBtn} disabled={state.busy}>
          {state.busy ? 'Saving…' : 'Save'}
        </button>
      </form>
      {state.msg ? (
        <p className={state.ok ? s.small : s.error} role="status">
          {state.msg}
        </p>
      ) : null}
      {c.entries.length ? (
        <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Amounts typed in">
          <table className={`${s.table} ${s.ecoTable}`}>
            <thead>
              <tr>
                <th scope="col">Typed in</th>
                <th scope="col">Month</th>
                <th scope="col">Amount</th>
                <th scope="col">From</th>
              </tr>
            </thead>
            <tbody>
              {c.entries.map((e, i) => (
                <tr key={`${e.at}-${i}`}>
                  <th scope="row" className={s.wrapCell}>
                    {label(e.item)}
                    {e.note ? <span>{e.note}</span> : null}
                  </th>
                  <td>{monthName(e.month)}</td>
                  <td>
                    <b>{e.usd == null ? 'taken back' : usd(e.usd)}</b>
                  </td>
                  <td>{e.source === 'owner' ? 'you' : 'our notes'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  )
}

export default AdminCosts
