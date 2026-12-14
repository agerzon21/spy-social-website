/**
 * Four more sections of /admin (ADMIN-HUB-1214 part 2), from public.owner_stats_ops: Money (out per day against the monthly
 * ceiling, and in), Online health (Play Online searches), Safety (cases, alerts, holds, drawing checks) and Membership (who
 * saw the membership page, from where, and how far they got). Counts and prices only.
 */
import { useState, type ReactNode } from 'react'
import { minus } from '../lib/adminEconomy'
import { alertName, placeName, secs, type FunnelCount, type MoneyLine, type OnlineCount, type OwnerOps } from '../lib/adminOps'
import { dayLabel, longDay, pct, shiftDay } from '../lib/adminStats'
import s from './Admin.module.css'

const fmt = (n: number) => Math.round(n).toLocaleString('en-US')
const usd = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const usd0 = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const are = (n: number) => (n === 1 ? 'is' : 'are')
const people = (n: number) => `${fmt(n)} ${n === 1 ? 'person' : 'people'}`
const FIRST_ROWS = 14
type Mixed = { ops: OwnerOps; mixed: boolean }

const spanOf = (ops: OwnerOps) => (ops.days > 90 ? `Since ${longDay(ops.from)}` : `Last ${fmt(ops.days)} days`)
/** "3 days ago" for a moment; the page's own day counts. */
const ago = (iso: string, now: number) => {
  const h = (now - Date.parse(iso)) / 3_600_000
  return h < 1 ? 'less than an hour ago' : h < 48 ? `${Math.round(h)} hours ago` : `${Math.round(h / 24)} days ago`
}
/** Newest first, every day from the first one on record. */
const daysDown = (from: string, today: string) => {
  const out: string[] = []
  for (let d = today; d >= from; d = shiftDay(d, -1)) out.push(d)
  return out
}

const Split = ({ on, r, t }: { on: boolean; r: ReactNode; t: ReactNode }) =>
  on ? (
    <span className={s.split}>
      real {r} + <span className={s.testPart}>test {t}</span>
    </span>
  ) : null

const Tile = ({ label, num, children }: { label: string; num: ReactNode; children?: ReactNode }) => (
  <div className={s.tile}>
    <span className={s.tileLabel}>{label}</span>
    <b className={s.tileNum}>{num}</b>
    {children}
  </div>
)

const DayHead = ({ day, today }: { day: string; today: string }) => (
  <th scope="row">
    {dayLabel(day)}
    {day.slice(0, 4) !== today.slice(0, 4) ? <span>{day.slice(0, 4)}</span> : null}
    {day === today ? <span>today, so far</span> : null}
  </th>
)

const Table = ({ label, head, children }: { label: string; head: [string, string?][]; children: ReactNode }) => (
  <div className={s.tableScroll} tabIndex={0} role="region" aria-label={label}>
    <table className={`${s.table} ${s.ecoTable}`}>
      <thead>
        <tr>
          {head.map(([a, b]) => (
            <th scope="col" key={a}>
              {a}
              {b ? <span>{b}</span> : null}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
)

const More = ({ total, shown, onAll }: { total: number; shown: number; onAll: () => void }) =>
  total > shown ? (
    <div className={s.more}>
      <button type="button" className={s.textBtn} onClick={onAll}>
        Show all {fmt(total)} days
      </button>
    </div>
  ) : null

/* ---- Money ---- */
const BASIS: Record<MoneyLine['basis'], string> = { measured: 'Measured', estimate: 'Estimate', once: 'One time', free: 'Free' }

export const OpsMoney = ({ ops }: { ops: OwnerOps }) => {
  const m = ops.money
  const month = new Date(`${m.month}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })
  const over = m.month_end - m.ceiling
  const est = m.lines.filter((l) => l.basis === 'estimate').reduce((a, l) => a + l.so_far, 0)
  const w = (n: number) => `${Math.min(100, (100 * n) / Math.max(m.ceiling, m.month_end))}%`
  return (
    <>
      <p className={s.tldr}>
        <strong>
          {month} so far: {usd0(m.so_far)} out, {usd0(m.income.gross)} in.
        </strong>{' '}
        At today’s pace the month ends at about {usd0(m.month_end)}, {over > 0 ? `${usd0(over)} over` : `${usd0(-over)} under`} the {usd0(m.ceiling)} ceiling.
        {m.size ? (
          <>
            {' '}
            The database is on {m.size.name}, {usd(m.size.usd_day)} a day.
          </>
        ) : null}
      </p>
      <div className={s.meter} role="img" aria-label={`${usd0(m.so_far)} spent, about ${usd0(m.month_end)} by the end of the month, ceiling ${usd0(m.ceiling)}`}>
        <span className={s.meterEnd} style={{ width: w(m.month_end) }} />
        <span className={s.meterNow} style={{ width: w(m.so_far) }} />
        <i style={{ insetInlineStart: w(m.ceiling) }} />
      </div>
      <p className={s.small}>Solid = spent so far, pale = where the month is heading, line = the {usd0(m.ceiling)} ceiling.</p>
      <div className={s.tiles}>
        <Tile label="Out so far" num={usd0(m.so_far)}>
          <span className={s.small}>
            {pct(m.so_far, m.ceiling)} of the ceiling; {usd0(est)} of it estimated
          </span>
        </Tile>
        <Tile label="Month end" num={`~${usd0(m.month_end)}`}>
          <span className={s.small}>if nothing changes</span>
        </Tile>
        <Tile label="Money in" num={usd0(m.income.gross)}>
          <span className={s.small}>
            {fmt(m.income.sales)} {m.income.sales === 1 ? 'sale' : 'sales'}; {usd0(m.income.proceeds)} after the stores’ cut
          </span>
        </Tile>
        <Tile label="In minus out" num={`${m.income.proceeds - m.so_far < 0 ? '−' : ''}${usd0(Math.abs(m.income.proceeds - m.so_far))}`}>
          <span className={s.small}>this month, so far</span>
        </Tile>
      </div>

      <section className={s.section} aria-labelledby="mon-lines">
        <h2 id="mon-lines" className={s.h2}>
          By service
        </h2>
        <Table label="Money out by service" head={[['Service'], ['So far'], ['Month end', 'at this pace'], ['How we know']]}>
          {m.lines.map((l) => (
            <tr key={l.line}>
              <th scope="row" className={s.wrapCell}>
                {l.line}
                <span>{l.note}</span>
              </th>
              <td>
                <b>{usd(l.so_far)}</b>
              </td>
              <td>
                <b>{usd(l.month_end)}</b>
              </td>
              <td>
                <span className={`${s.tag} ${l.basis === 'estimate' ? s.tagEst : ''}`}>{BASIS[l.basis]}</span>
              </td>
            </tr>
          ))}
          <tr>
            <th scope="row">Total</th>
            <td>
              <b>{usd(m.so_far)}</b>
            </td>
            <td>
              <b>{usd(m.month_end)}</b>
            </td>
            <td />
          </tr>
        </Table>
        <p className={s.small}>
          <b>Measured</b> = worked out from readings we take ourselves (the database size each day, our AI meters). <b>Estimate</b> = a plan price typed in on{' '}
          {dayLabel(m.prices_read)}; those bills were never read from the accounts. This is cost by day, tax in, not the day a card is charged, so it will
          not equal an invoice. Claude’s own accounts are not in it.
        </p>
        {m.outside.length ? (
          <p className={s.small}>
            One-time items kept out of the ceiling: {m.outside.map((o) => `${o.line} ${usd0(o.usd)} (${o.note})`).join('; ')}.
          </p>
        ) : null}
      </section>

      <section className={s.section} aria-labelledby="mon-days">
        <h2 id="mon-days" className={s.h2}>
          Money out per day
        </h2>
        <Table label="Money out per day" head={[['Day'], ['Total'], ['Supabase', 'database + plan'], ['OpenAI', 'players'], ['Other plans', 'estimate']]}>
          {[...m.days].reverse().map((d) => (
            <tr key={d.day}>
              <DayHead day={d.day} today={m.today} />
              <td>
                <b>{usd(d.total)}</b>
              </td>
              <td>{usd(d.supabase)}</td>
              <td>{usd(d.openai)}</td>
              <td>{usd(d.other)}</td>
            </tr>
          ))}
        </Table>
        <p className={s.small}>
          One-time lines have no day, so the days add up to the total without them. Days of this month only; the range and the test switch above do not change
          this tab.
        </p>
      </section>
    </>
  )
}

/* ---- Online health ---- */
export const OpsOnline = ({ ops, mixed }: Mixed) => {
  const [limit, setLimit] = useState(FIRST_ROWS)
  const cur = mixed ? ops.online.all : ops.online.real
  const real = ops.online.real
  const test = mixed ? minus(ops.online.all, ops.online.real) : null
  const t = cur.total
  const rt = real.total
  const peaks = Object.values(cur.by_day).map((d) => d.peak)
  const peak = peaks.length ? Math.max(...peaks) : 0
  const from = ops.online.first && ops.online.first > ops.from ? ops.online.first : ops.from
  const days = daysDown(from, ops.today)
  const LAUNCH = '2026-12-08'
  const since = Object.entries(cur.by_day).filter(([d]) => d >= LAUNCH).map(([, d]) => d)
  const sl = { searches: since.reduce((a, d) => a + d.searches, 0), matched: since.reduce((a, d) => a + d.matched, 0), peak: Math.max(0, ...since.map((d) => d.peak)) }
  const hours = Array.from({ length: 24 }, (_, h) => cur.by_hour[String(h)] ?? 0)
  const top = Math.max(1, ...hours)
  const hourName = (h: number) => `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? 'AM' : 'PM'}`
  const busiest = hours.map((n, h) => ({ n, h })).sort((a, b) => b.n - a.n).slice(0, 3)
  const sp = (k: keyof OnlineCount) => <Split on={mixed} r={fmt(Number(rt?.[k] ?? 0))} t={fmt(Number(t?.[k] ?? 0) - Number(rt?.[k] ?? 0))} />
  if (!t) return <p className={s.muted}>Nobody searched in Play Online in these days.</p>
  return (
    <>
      <p className={s.tldr}>
        <strong>
          {spanOf(ops)}, {mixed ? 'everyone' : 'real players only'}: {fmt(t.matched)} of {fmt(t.searches)} searches found a game ({pct(t.matched, t.searches)}).
        </strong>{' '}
        {people(t.people)} searched; {fmt(t.matched_people)} of them got into a game. {fmt(t.gave_up)} searches ended with the player leaving and{' '}
        {fmt(t.dropped)} with the app closed or gone quiet. At most {fmt(peak)} {peak === 1 ? 'person was' : 'people were'} searching at the same moment; the smallest
        table needs 4.{t.night ? ` ${fmt(t.night)} of the searches were for a Game Night, when many come at once.` : ''}
      </p>
      {from < LAUNCH && sl.searches > 0 ? (
        <p className={s.callout}>
          <strong>Since launch (Dec 8) only:</strong> {fmt(sl.matched)} of {fmt(sl.searches)} searches found a game ({pct(sl.matched, sl.searches)}), and never more than{' '}
          {people(sl.peak)} searched at the same moment. The days before it are testers and Game Nights.
        </p>
      ) : null}
      <div className={s.tiles}>
        <Tile label="Searches" num={fmt(t.searches)}>
          <span className={s.small}>by {people(t.people)}</span>
          {sp('searches')}
        </Tile>
        <Tile label="Found a game" num={pct(t.matched, t.searches)}>
          <span className={s.small}>
            {fmt(t.matched)} searches, {fmt(t.games)} games
          </span>
          {sp('matched')}
        </Tile>
        <Tile label="Most at once" num={fmt(peak)}>
          <span className={s.small}>searching at the same moment</span>
        </Tile>
        <Tile label="Wait before leaving" num={secs(t.wait_quit)}>
          <span className={s.small}>half left sooner; a match took {secs(t.wait_match)}</span>
        </Tile>
      </div>

      <section className={s.section} aria-labelledby="on-hours">
        <h2 id="on-hours" className={s.h2}>
          When people search
        </h2>
        <div className={`${s.chart} ${s.hoursBox}`}>
          <div className={s.hours} role="img" aria-label={`Searches by hour, New York time: ${hours.map((n, h) => `${hourName(h)} ${n}`).join(', ')}`}>
            {hours.map((n, h) => (
              <div key={h} title={`${hourName(h)}: ${fmt(n)} searches`}>
                <b>{n || ''}</b>
                <i style={{ height: `${(100 * n) / top}%` }} />
                <span>{h % 6 === 0 ? hourName(h) : ''}</span>
              </div>
            ))}
          </div>
          <p className={s.small}>
            Searches by the hour they started, New York time, all these days together. Busiest: {busiest.map((b) => `${hourName(b.h)} (${fmt(b.n)})`).join(', ')}.
            {t.night ? ' Game Nights are in it.' : ''}
          </p>
        </div>
      </section>

      <section className={s.section} aria-labelledby="on-days">
        <h2 id="on-days" className={s.h2}>
          Day by day
        </h2>
        <Table
          label="Play Online searches per day"
          head={[['Day'], ['Searches', 'people'], ['Found a game', 'of searches'], ['Player left', 'typical wait'], ['App closed', 'or gone quiet'], ['Most at once', 'searching']]}
        >
          {days.slice(0, limit).map((day) => {
            const d = cur.by_day[day]
            const r = real.by_day[day]
            const x = test?.by_day[day]
            return (
              <tr key={day}>
                <DayHead day={day} today={ops.today} />
                <td>
                  <b>{fmt(d?.searches ?? 0)}</b>
                  {d ? <span>{people(d.people)}</span> : null}
                  {d ? <Split on={mixed} r={fmt(r?.searches ?? 0)} t={fmt(x?.searches ?? 0)} /> : null}
                </td>
                <td>
                  <b>{fmt(d?.matched ?? 0)}</b>
                  {d ? <span>{pct(d.matched, d.searches)}</span> : null}
                  {d ? <Split on={mixed} r={fmt(r?.matched ?? 0)} t={fmt(x?.matched ?? 0)} /> : null}
                </td>
                <td>
                  <b>{fmt(d?.gave_up ?? 0)}</b>
                  {d && d.wait_quit != null ? <span>{secs(d.wait_quit)}</span> : null}
                </td>
                <td>
                  <b>{fmt(d?.dropped ?? 0)}</b>
                </td>
                <td>
                  <b>{fmt(d?.peak ?? 0)}</b>
                </td>
              </tr>
            )
          })}
        </Table>
        <More total={days.length} shown={limit} onAll={() => setLimit(days.length)} />
        <p className={s.small}>
          Typical wait = the middle one of everyone who left or went quiet that day. App closed = the phone stopped answering, so the search was ended for them.
          Searches still running: {fmt(t.now)}.
        </p>
      </section>

      <div className={`${s.cards} ${s.section}`}>
        <section className={s.card}>
          <h3 className={s.cardTitle}>What they searched for</h3>
          <dl className={s.facts}>
            {Object.entries(cur.by_game)
              .sort((a, b) => b[1].searches - a[1].searches)
              .map(([g, v]) => [
                <dt key={`${g}-t`}>{g === 'either' ? 'Either game' : g}</dt>,
                <dd key={`${g}-d`}>
                  {fmt(v.searches)} <span className={s.small}>{fmt(v.matched)} found</span>
                </dd>,
              ])}
            <dt>For a Game Night</dt>
            <dd>{fmt(t.night)}</dd>
          </dl>
        </section>
        <section className={s.card}>
          <h3 className={s.cardTitle}>Waiting for a first online game</h3>
          <dl className={s.facts}>
            <dt>Creator codes claimed, gift still locked</dt>
            <dd>{fmt(cur.code_claims)}</dd>
            <dt>Intercepts in them</dt>
            <dd>{fmt(cur.code_intercepts)}</dd>
          </dl>
          <p className={s.small}>A creator code’s Intercepts arrive after the player’s first Play Online game that counts. Now, not tied to the range.</p>
        </section>
      </div>
    </>
  )
}

/* ---- Safety ---- */
const WAITING: [keyof OwnerOps['safety']['waiting'], string][] = [
  ['problem_reports', 'Problem reports not read'],
  ['pack_reports', 'Custom pack reports'],
  ['review_requests', 'Players asking for a review'],
  ['auto_suspensions', 'Automatic suspensions to confirm'],
  ['party_flags', 'Party flags'],
  ['social_flags', 'Social flags'],
  ['trade_flags', 'Trade flags'],
]
const SANCTION: Record<string, string> = { public_suspend: 'Suspended from public play', ban: 'Banned', chat_mute: 'Chat muted' }
const words = (k: string) => k.charAt(0).toUpperCase() + k.slice(1).replace(/_/g, ' ')

export const OpsSafety = ({ ops }: { ops: OwnerOps }) => {
  const [limit, setLimit] = useState(FIRST_ROWS)
  const [now] = useState(() => Date.now())
  const z = ops.safety
  const c = z.cases
  const d = z.drawings
  const waiting = WAITING.reduce((a, [k]) => a + z.waiting[k], 0)
  const holds = z.holds.integrity + z.holds.night
  const days = daysDown(ops.from, ops.today)
  const types = Object.entries(z.case_types).sort((a, b) => b[1] - a[1])
  const on = Object.entries(z.sanctions_on)
  return (
    <>
      <p className={s.tldr}>
        <strong>
          {c.open + z.alerts_open + waiting === 0
            ? 'Nothing is waiting for you.'
            : `Waiting for you: ${[
                c.open ? `${fmt(c.open)} open ${c.open === 1 ? 'case' : 'cases'}` : '',
                z.alerts_open ? `${fmt(z.alerts_open)} ${z.alerts_open === 1 ? 'alert' : 'alerts'}` : '',
                ...WAITING.filter(([k]) => z.waiting[k] > 0).map(([k, l]) => `${l.toLowerCase()} (${fmt(z.waiting[k])})`),
              ]
                .filter(Boolean)
                .join(', ')}.`}
        </strong>{' '}
        {c.open && c.oldest_open ? `The oldest open case came ${ago(c.oldest_open, now)}; ${fmt(c.overdue)} ${are(c.overdue)} past due. ` : ''}
        {fmt(holds)} {holds === 1 ? 'player is' : 'players are'} on hold. {spanOf(ops)}: {fmt(c.opened)} new cases, {fmt(z.reports.in_range)}{' '}
        {z.reports.in_range === 1 ? 'report' : 'reports'} from players, {fmt(d.checked)} drawings checked.
      </p>
      <div className={s.tiles}>
        <Tile label="Open cases" num={fmt(c.open)}>
          <span className={s.small}>
            {fmt(c.urgent)} urgent · {fmt(c.child)} child safety
          </span>
        </Tile>
        <Tile label="Alerts to confirm" num={fmt(z.alerts_open)}>
          <span className={s.small}>automatic, not acknowledged</span>
        </Tile>
        <Tile label="On hold" num={fmt(holds)}>
          <span className={s.small}>{z.holds.integrity_ever + z.holds.night_ever === 0 ? 'nobody ever has been' : `${fmt(z.holds.integrity_ever + z.holds.night_ever)} ever`}</span>
        </Tile>
        <Tile label="Other waiting" num={fmt(waiting)}>
          <span className={s.small}>
            {WAITING.filter(([k]) => z.waiting[k] > 0)
              .map(([k, l]) => `${l.toLowerCase()}: ${fmt(z.waiting[k])}`)
              .join(' · ') || 'nothing'}
          </span>
        </Tile>
      </div>

      <section className={s.section} aria-labelledby="sa-alerts">
        <h2 id="sa-alerts" className={s.h2}>
          Automatic alerts by type
        </h2>
        {z.alerts.length ? (
          <Table label="Automatic alerts by type" head={[['Alert'], ['Level'], ['In these days'], ['Open'], ['Last one']]}>
            {z.alerts.map((a) => (
              <tr key={a.code}>
                <th scope="row" className={s.wrapCell}>
                  {alertName(a.code)}
                  <span>{a.code}</span>
                </th>
                <td>{a.level}</td>
                <td>
                  <b>{fmt(a.n)}</b>
                </td>
                <td>
                  <b>{fmt(a.open)}</b>
                </td>
                <td>{new Date(a.last).toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'America/New_York' })}</td>
              </tr>
            ))}
          </Table>
        ) : (
          <p className={s.muted}>No alerts in these days.</p>
        )}
        <p className={s.small}>P1 = at any hour, P2 = in the daytime, P3 = in the morning summary. No names here: open the Owner Console in the app for the details.</p>
      </section>

      <div className={`${s.cards} ${s.section}`}>
        <section className={s.card}>
          <h3 className={s.cardTitle}>Cases</h3>
          <dl className={s.facts}>
            <dt>New in these days</dt>
            <dd>{fmt(c.opened)}</dd>
            {types.map(([k, n]) => [
              <dt key={`${k}-t`} className={s.factSub}>
                {words(k)}
              </dt>,
              <dd key={`${k}-d`} className={s.factSub}>
                {fmt(n)}
              </dd>,
            ])}
            <dt>Closed · with action</dt>
            <dd>
              {fmt(c.closed)} · {fmt(c.actioned)}
            </dd>
            <dt>Typical time to close</dt>
            <dd>{c.median_hours == null ? '–' : c.median_hours < 1 ? `${Math.round(c.median_hours * 60)} min` : `${c.median_hours} h`}</dd>
            <dt>All cases so far</dt>
            <dd>{fmt(c.all_time)}</dd>
          </dl>
        </section>
        <section className={s.card}>
          <h3 className={s.cardTitle}>Drawing checks</h3>
          <dl className={s.facts}>
            <dt>Drawings checked</dt>
            <dd>{fmt(d.checked)}</dd>
            <dt className={s.factSub}>AI check · free check</dt>
            <dd className={s.factSub}>
              {fmt(d.ai)} · {fmt(d.free)}
            </dd>
            <dt>Flagged · serious</dt>
            <dd>
              {fmt(d.strike)} · {fmt(d.serious)}
            </dd>
            <dt>Taken down</dt>
            <dd>{fmt(d.taken_down)}</dd>
            <dt>Our decision reversed later</dt>
            <dd>{fmt(d.overturned)}</dd>
            <dt>Check failed · skipped</dt>
            <dd>
              {fmt(d.failed)} · {fmt(d.skipped)}
            </dd>
            <dt>In line now</dt>
            <dd>{fmt(d.queued)}</dd>
            <dt>Typical check</dt>
            <dd>{d.median_secs == null ? '–' : `${d.median_secs} s`}</dd>
          </dl>
        </section>
        <section className={s.card}>
          <h3 className={s.cardTitle}>Holds and suspensions now</h3>
          <dl className={s.facts}>
            <dt>Integrity holds</dt>
            <dd>{fmt(z.holds.integrity)}</dd>
            <dt>Game Night holds</dt>
            <dd>{fmt(z.holds.night)}</dd>
            {on.length ? (
              on.map(([k, n]) => [<dt key={`${k}-t`}>{SANCTION[k] ?? words(k)}</dt>, <dd key={`${k}-d`}>{fmt(n)}</dd>])
            ) : (
              <>
                <dt>Suspended or banned</dt>
                <dd>0</dd>
              </>
            )}
          </dl>
        </section>
        <section className={s.card}>
          <h3 className={s.cardTitle}>Waiting for a look</h3>
          <dl className={s.facts}>
            {WAITING.map(([k, l]) => [<dt key={`${k}-t`}>{l}</dt>, <dd key={`${k}-d`}>{fmt(z.waiting[k])}</dd>])}
          </dl>
        </section>
      </div>

      <section className={s.section} aria-labelledby="sa-days">
        <h2 id="sa-days" className={s.h2}>
          Day by day
        </h2>
        <Table label="Safety per day" head={[['Day'], ['Reports', 'from players'], ['New cases'], ['Alerts'], ['Drawings', 'checked'], ['Flagged', 'of those']]}>
          {days.slice(0, limit).map((day) => {
            const x = z.by_day[day]
            return (
              <tr key={day}>
                <DayHead day={day} today={ops.today} />
                <td>
                  <b>{fmt(x?.reports ?? 0)}</b>
                </td>
                <td>
                  <b>{fmt(x?.cases ?? 0)}</b>
                </td>
                <td>
                  <b>{fmt(x?.alerts ?? 0)}</b>
                </td>
                <td>
                  <b>{fmt(x?.drawings ?? 0)}</b>
                </td>
                <td>
                  <b>{fmt(x?.flagged ?? 0)}</b>
                </td>
              </tr>
            )
          })}
        </Table>
        <More total={days.length} shown={limit} onAll={() => setLimit(days.length)} />
        <p className={s.small}>
          This tab counts everyone, our test accounts too, so the test switch above does not change it. “Now” numbers do not depend on the range.
        </p>
      </section>
    </>
  )
}

/* ---- Membership by placement ---- */
export const OpsMembership = ({ ops, mixed }: Mixed) => {
  const cur = mixed ? ops.funnel.all : ops.funnel.real
  const real = ops.funnel.real
  const t = cur.total
  const zero: FunnelCount = { views: 0, people: 0, taps: 0, starts: 0, cancels: 0, app_ok: 0, no_store: 0 }
  const v = t ?? zero
  const r0 = real.total ?? zero
  const places = Object.entries(cur.by_source)
    .filter(([, x]) => x.people + x.taps + x.starts > 0)
    .sort((a, b) => b[1].people - a[1].people || b[1].views - a[1].views)
  const named = places.find(([k]) => k !== 'not_recorded' && k !== 'unknown' && k !== 'other')
  const days = Object.keys(cur.by_day).sort().reverse()
  // Buying starts at "store sheet opened" on today's app; the next version also records the tap on our own button.
  const tried = Math.max(v.taps, v.starts)
  const steps: [string, number][] = [
    ['Used the app', cur.active],
    ['Saw the membership page', v.people],
    ['Tapped to buy', tried],
    ['Opened the store’s pay sheet', v.starts],
    ['Bought', cur.bought],
  ]
  return (
    <>
      <p className={s.tldr}>
        <strong>
          {spanOf(ops)}, {mixed ? 'everyone' : 'real players only'}: {fmt(v.people)} of {fmt(cur.active)} players saw the membership page ({pct(v.people, cur.active)}),{' '}
          {fmt(tried)} tapped to buy, {fmt(cur.bought)} bought.
        </strong>
        {named ? (
          <>
            {' '}
            The place that brought the most: “{placeName(named[0])}” ({fmt(named[1].people)} {named[1].people === 1 ? 'player' : 'players'}).
          </>
        ) : null}
      </p>
      <section className={s.section} aria-labelledby="mb-steps">
        <h2 id="mb-steps" className={s.h2}>
          Step by step
        </h2>
        <ol className={s.funnel}>
          {steps.map(([label, n], i) => (
            <li key={label} className={s.step}>
              <div className={s.stepHead}>
                <span>{label}</span>
                <span className={s.stepNum}>
                  {fmt(n)} {i ? <span className={s.small}>{pct(n, cur.active)}</span> : null}
                </span>
              </div>
              <div className={s.bar} aria-hidden="true">
                <span style={{ width: `${n > 0 && cur.active > 0 ? Math.max(1.5, (100 * n) / cur.active) : 0}%` }} />
              </div>
            </li>
          ))}
        </ol>
        <p className={s.small}>
          Players, each counted once. Bought = real store purchases only; purchases in the stores’ test mode are left out, so a tester can show as “opened the
          pay sheet” without one.
          {v.no_store ? ` ${fmt(v.no_store)} more opened the page where buying is not possible.` : ''}
        </p>
      </section>
      <section className={s.section} aria-labelledby="mb-places">
        <h2 id="mb-places" className={s.h2}>
          By place in the app
        </h2>
        {places.length ? (
          <Table label="Membership page by place" head={[['Opened from'], ['Saw it', 'players'], ['Times'], ['Tapped to buy', 'players'], ['Pay sheet', 'players']]}>
            {places.map(([k, x]) => (
              <tr key={k}>
                <th scope="row" className={s.wrapCell}>
                  {placeName(k)}
                </th>
                <td>
                  <b>{fmt(x.people)}</b>
                  <Split on={mixed} r={fmt(real.by_source[k]?.people ?? 0)} t={fmt(x.people - (real.by_source[k]?.people ?? 0))} />
                </td>
                <td>{fmt(x.views)}</td>
                <td>
                  <b>{fmt(Math.max(x.taps, x.starts))}</b>
                </td>
                <td>{fmt(x.starts)}</td>
              </tr>
            ))}
          </Table>
        ) : (
          <p className={s.muted}>Nobody opened the membership page in these days.</p>
        )}
        <p className={s.small}>
          A player who came from two places is in both rows. Places are on record since Dec 7. The app’s older versions did not say where a purchase started, so a
          tap can sit under “{placeName('not_recorded')}”.
        </p>
      </section>
      <section className={s.section} aria-labelledby="mb-days">
        <h2 id="mb-days" className={s.h2}>
          Day by day
        </h2>
        {days.length ? (
          <Table label="Membership page per day" head={[['Day'], ['Saw it', 'players'], ['Times'], ['Tapped to buy', 'players']]}>
            {days.map((day) => {
              const x = cur.by_day[day]
              const r = real.by_day[day] ?? zero
              return (
                <tr key={day}>
                  <DayHead day={day} today={ops.today} />
                  <td>
                    <b>{fmt(x.people)}</b>
                    <Split on={mixed} r={fmt(r.people)} t={fmt(x.people - r.people)} />
                  </td>
                  <td>{fmt(x.views)}</td>
                  <td>
                    <b>{fmt(Math.max(x.taps, x.starts))}</b>
                  </td>
                </tr>
              )
            })}
          </Table>
        ) : null}
        <p className={s.small}>
          Only days when somebody opened the page. {mixed ? `Real players: ${fmt(r0.people)} in all. ` : ''}Members and money are on the Economy and Money tabs.
        </p>
      </section>
    </>
  )
}
