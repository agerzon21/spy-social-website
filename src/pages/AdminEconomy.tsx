/**
 * The Economy tab of /admin (ADMIN-HUB-1214): Intercepts given and opened by source, gifts against earned, what opening
 * them gave, Intel, Game Night points, the Black Market and membership. `test` is set only while test accounts are
 * included (every number then shows its real + test split). Counts only.
 */
import { useState, type ReactNode } from 'react'
import AdminGamesChart, { type ChartWords } from './AdminGamesChart'
import { chartDays, dayLabel, longDay, pct } from '../lib/adminStats'
import { KINDS, RARITIES, ecoDays, ecoTotals, intelTotals, kindOf, minus, type EcoSet, type OwnerEconomy } from '../lib/adminEconomy'
import s from './Admin.module.css'

const fmt = (n: number) => Math.round(n).toLocaleString('en-US')
const signed = (n: number) => (n > 0 ? `+${fmt(n)}` : n < 0 ? `−${fmt(-n)}` : '0')
const icpt = (n: number) => (n === 1 ? 'Intercept' : 'Intercepts')
const FIRST_ROWS = 14

const WORDS: ChartWords = {
  title: 'Intercepts given',
  one: 'Intercept',
  many: 'Intercepts',
  a: 'Gifts',
  b: 'Earned',
  aText: 'gifts',
  bText: 'earned',
  note: 'Gifts = from us (Welcome, the pre-launch thank-you) or a creator code; earned = by playing (daily, streak, Game Night).',
  onRecord: 'days with the economy on record',
}

type Props = { eco: OwnerEconomy; mixed: boolean }

const AdminEconomy = ({ eco, mixed }: Props) => {
  const [limit, setLimit] = useState(FIRST_ROWS)
  const real = eco.real
  const cur = mixed ? eco.all : eco.real
  const test: EcoSet | null = mixed ? minus(eco.all, eco.real) : null
  const t = ecoTotals(cur)
  const tr = ecoTotals(real)
  const tt = test ? ecoTotals(test) : null
  const allTime = eco.days > 90
  const span = allTime ? `All time, since ${longDay(eco.history_from ?? eco.from)}` : `Last ${fmt(eco.days)} days`
  const who = mixed ? 'everyone' : 'real players only'

  /** "real 12 + test 3" under a number while test accounts are included. */
  const split = (r: number | undefined, x: number | undefined, show: (n: number) => ReactNode = fmt) =>
    mixed ? (
      <span className={s.split}>
        real {show(r ?? 0)} + <span className={s.testPart}>test {show(x ?? 0)}</span>
      </span>
    ) : null

  const days = ecoDays(cur, eco.from, eco.today, eco.history_from)
  const realDays = new Map(ecoDays(real, eco.from, eco.today, eco.history_from).map((d) => [d.day, d]))
  const testDays = new Map((test ? ecoDays(test, eco.from, eco.today, eco.history_from) : []).map((d) => [d.day, d]))
  const chart = chartDays(
    days.map((d) => ({ day: d.day, games_private: d.given_gift, games_online: d.given_earned, games_room_unknown: 0 })),
    test ? new Map([...testDays].map(([d, x]) => [d, x.given_gift + x.given_earned])) : null,
    days[0]?.day ?? eco.from,
  )
  const rows = [...days].reverse().slice(0, limit)
  const left = days.length - rows.length
  const kinds = KINDS.filter((k) => k.always || Object.values(kindOf(cur, k.key)).some((n) => n > 0))
  const thanksOpened = kindOf(cur, 'thanks').opened
  const wel = kindOf(cur, 'welcome')
  const welR = kindOf(real, 'welcome')
  const welT = test ? kindOf(test, 'welcome') : null
  const thanks = kindOf(cur, 'thanks')
  const otherGifts = t.givenGift - wel.given - thanks.given
  const it = intelTotals(cur)
  const itR = intelTotals(real)
  const itT = test ? intelTotals(test) : null
  const rarTotal = RARITIES.reduce((n, r) => n + (cur.rarity.by[r.key] ?? 0), 0) + (cur.rarity.by.unknown ?? 0)
  const m = cur.market
  const marketQuiet = Object.values(m).every((n) => n === 0)

  return (
    <>
      <p className={s.tldr}>
        <strong>
          {span}, {who}:
        </strong>{' '}
        {fmt(t.given)} {icpt(t.given)} given: {fmt(wel.given)} Welcome {wel.given === 1 ? 'gift' : 'gifts'}, {fmt(t.givenEarned)} earned by playing
        {thanks.given ? <>, {fmt(thanks.given)} pre-launch thank-you</> : null}
        {otherGifts ? <>, {fmt(otherGifts)} other gifts</> : null}.{' '}
        {t.given > 0 ? (
          <>
            {fmt(t.openedOfGiven)} of them are opened ({pct(t.openedOfGiven, t.given)}): {fmt(wel.given_opened)} of {fmt(wel.given)} Welcome gifts (
            {pct(wel.given_opened, wel.given)}), {fmt(t.openedOfEarned)} of {fmt(t.givenEarned)} earned ({pct(t.openedOfEarned, t.givenEarned)})
            {thanks.given ? (
              <>
                , {fmt(thanks.given_opened)} of {fmt(thanks.given)} thank-you ones ({pct(thanks.given_opened, thanks.given)})
              </>
            ) : null}
            .{' '}
          </>
        ) : null}
        Players opened {fmt(t.opened)} {icpt(t.opened)} in these days
        {thanksOpened > 0 ? <> ({fmt(thanksOpened)} of them pre-launch thank-you ones)</> : null}. {fmt(t.waiting)} wait unopened now, held by{' '}
        {fmt(cur.people.waiting)} {cur.people.waiting === 1 ? 'player' : 'players'}.
        {mixed && tt ? (
          <span className={s.hiddenLine}>
            Given: real {fmt(tr.given)} + <span className={s.testPart}>test {fmt(tt.given)}</span>; opened: real {fmt(tr.opened)} +{' '}
            <span className={s.testPart}>test {fmt(tt.opened)}</span>.
          </span>
        ) : null}
      </p>

      <div className={s.tiles}>
        <div className={s.tile}>
          <span className={s.tileLabel}>Given</span>
          <b className={s.tileNum}>{fmt(t.given)}</b>
          <span className={s.small}>
            {fmt(t.givenGift)} gifts · {fmt(t.givenEarned)} earned
          </span>
          {split(tr.given, tt?.given)}
        </div>
        <div className={s.tile}>
          <span className={s.tileLabel}>Opened since</span>
          <b className={s.tileNum}>{fmt(t.openedOfGiven)}</b>
          <span className={s.small}>{pct(t.openedOfGiven, t.given)} of those given</span>
          {split(tr.openedOfGiven, tt?.openedOfGiven)}
        </div>
        <div className={s.tile}>
          <span className={s.tileLabel}>Welcome gifts opened</span>
          <b className={s.tileNum}>{pct(wel.given_opened, wel.given)}</b>
          <span className={s.small}>
            {fmt(wel.given_opened)} of {fmt(wel.given)}
          </span>
          {split(welR.given_opened, welT?.given_opened)}
        </div>
        <div className={s.tile}>
          <span className={s.tileLabel}>Earned opened</span>
          <b className={s.tileNum}>{pct(t.openedOfEarned, t.givenEarned)}</b>
          <span className={s.small}>
            {fmt(t.openedOfEarned)} of {fmt(t.givenEarned)}
          </span>
          {split(tr.openedOfEarned, tt?.openedOfEarned)}
        </div>
      </div>

      <section className={s.section} aria-labelledby="eco-src">
        <h2 id="eco-src" className={s.h2}>
          Where Intercepts come from
        </h2>
        <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Intercepts by source">
          <table className={`${s.table} ${s.ecoTable}`}>
            <thead>
              <tr>
                <th scope="col">Source</th>
                <th scope="col">
                  Given
                  <span>in these days</span>
                </th>
                <th scope="col">
                  Opened
                  <span>of those, so far</span>
                </th>
                <th scope="col">
                  Opened
                  <span>in these days, any</span>
                </th>
                <th scope="col">
                  Waiting
                  <span>unopened now</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {kinds.map((k) => {
                const v = kindOf(cur, k.key)
                const r = kindOf(real, k.key)
                const x = test ? kindOf(test, k.key) : null
                return (
                  <tr key={k.key}>
                    <th scope="row">
                      {k.label}
                      <span>{k.gift ? 'gift' : 'earned'}</span>
                    </th>
                    <td>
                      <b>{fmt(v.given)}</b>
                      {split(r.given, x?.given)}
                    </td>
                    <td>
                      {v.given > 0 ? (
                        <>
                          <b>{fmt(v.given_opened)}</b>
                          <span>{pct(v.given_opened, v.given)}</span>
                        </>
                      ) : (
                        <span>–</span>
                      )}
                      {split(r.given_opened, x?.given_opened)}
                    </td>
                    <td>
                      <b>{fmt(v.opened)}</b>
                      {split(r.opened, x?.opened)}
                    </td>
                    <td>
                      <b>{fmt(v.waiting)}</b>
                      {split(r.waiting, x?.waiting)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className={s.small}>
          “Opened, of those” follows the Intercepts given in these days; “Opened, in these days” counts every opening in the days, whenever the
          Intercept was given (the pre-launch thank-you ones were all given on {longDay('2026-12-04')}). Waiting = not opened yet, from any day.
        </p>
      </section>

      <section className={s.section} aria-labelledby="eco-days">
        <h2 id="eco-days" className={s.h2}>
          Day by day
        </h2>
        {chart.length ? <AdminGamesChart days={chart} today={eco.today} asked={eco.days} words={WORDS} /> : null}
        <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Economy per day">
          <table className={`${s.table} ${s.ecoTable}`}>
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">
                  Given
                  <span>gifts · earned</span>
                </th>
                <th scope="col">
                  Opened
                  <span>gifts · earned</span>
                </th>
                <th scope="col">
                  Opened by
                  <span>players</span>
                </th>
                <th scope="col">
                  Intel
                  <span>earned by playing</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => {
                const r = realDays.get(d.day)
                const x = testDays.get(d.day)
                return (
                  <tr key={d.day}>
                    <th scope="row">
                      {dayLabel(d.day)}
                      {d.day.slice(0, 4) !== eco.today.slice(0, 4) ? <span>{d.day.slice(0, 4)}</span> : null}
                      {d.day === eco.today ? <span>today, so far</span> : null}
                    </th>
                    <td>
                      <b>{fmt(d.given_gift + d.given_earned)}</b>
                      <span>
                        {fmt(d.given_gift)} · {fmt(d.given_earned)}
                      </span>
                      {split(r && r.given_gift + r.given_earned, x && x.given_gift + x.given_earned)}
                    </td>
                    <td>
                      <b>{fmt(d.opened_gift + d.opened_earned)}</b>
                      <span>
                        {fmt(d.opened_gift)} · {fmt(d.opened_earned)}
                      </span>
                      {split(r && r.opened_gift + r.opened_earned, x && x.opened_gift + x.opened_earned)}
                    </td>
                    <td>
                      <b>{fmt(d.openers)}</b>
                      {split(r?.openers, x?.openers)}
                    </td>
                    <td>
                      <b>{fmt(d.intel)}</b>
                      {split(r?.intel, x?.intel)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {left > 0 ? (
          <div className={s.more}>
            <button type="button" className={s.textBtn} onClick={() => setLimit(days.length)}>
              Show all {fmt(days.length)} days
            </button>
          </div>
        ) : null}
      </section>

      <div className={`${s.cards} ${s.section}`}>
        <section className={s.card} aria-labelledby="eco-rar">
          <h3 id="eco-rar" className={s.cardTitle}>
            What opened Intercepts gave
          </h3>
          {rarTotal > 0 ? (
            <ul className={s.bars}>
              {RARITIES.map((r) => {
                const n = cur.rarity.by[r.key] ?? 0
                return (
                  <li key={r.key}>
                    <div className={s.stepHead}>
                      <span>{r.label}</span>
                      <span className={s.stepNum}>
                        {fmt(n)} <span className={s.small}>{pct(n, rarTotal)}</span>
                        {split(real.rarity.by[r.key], test?.rarity.by[r.key])}
                      </span>
                    </div>
                    <div className={`${s.bar} ${s.barThin}`} aria-hidden="true">
                      <span style={{ width: `${n > 0 ? Math.max(1.5, (100 * n) / rarTotal) : 0}%` }} />
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className={s.muted}>Nothing opened in these days.</p>
          )}
          <dl className={`${s.facts} ${s.factsGap}`}>
            <dt>Unique (Intercepted origin)</dt>
            <dd>
              {fmt(cur.rarity.unique)}
              {split(real.rarity.unique, test?.rarity.unique)}
            </dd>
            <dt>Duplicates of an item they had</dt>
            <dd>
              {fmt(cur.rarity.duplicates)}
              {split(real.rarity.duplicates, test?.rarity.duplicates)}
            </dd>
            <dt>Players who opened one</dt>
            <dd>
              {fmt(cur.people.opened)}
              {split(real.people.opened, test?.people.opened)}
            </dd>
          </dl>
        </section>

        <section className={s.card} aria-labelledby="eco-intel">
          <h3 id="eco-intel" className={s.cardTitle}>
            Intel and Game Night points
          </h3>
          <dl className={s.facts}>
            <dt>Intel in players’ wallets now</dt>
            <dd>
              {fmt(cur.intel.now.balance + cur.intel.now.locked)}
              {split(real.intel.now.balance + real.intel.now.locked, test ? test.intel.now.balance + test.intel.now.locked : 0)}
            </dd>
            <dt>Players holding Intel</dt>
            <dd>
              {fmt(cur.intel.now.holders)}
              {split(real.intel.now.holders, test?.intel.now.holders)}
            </dd>
            <dt>Earned by playing, these days</dt>
            <dd>
              {fmt(it.play)}
              {split(itR.play, itT?.play)}
            </dd>
            <dt className={s.factSub}>daily rewards · games</dt>
            <dd className={s.factSub}>
              {fmt(it.by.daily ?? 0)} · {fmt(it.by.game ?? 0)}
            </dd>
            <dt>Black Market and trades (net)</dt>
            <dd>
              {signed(it.market)}
              {split(itR.market, itT?.market, signed)}
            </dd>
            <dt>Our adjustments (net)</dt>
            <dd>
              {signed(it.ours)}
              {split(itR.ours, itT?.ours, signed)}
            </dd>
            <dt>Game Night points held now</dt>
            <dd>
              {fmt(cur.gn.balance)}
              {split(real.gn.balance, test?.gn.balance)}
            </dd>
            <dt className={s.factSub}>by players</dt>
            <dd className={s.factSub}>{fmt(cur.gn.holders)}</dd>
          </dl>
          <p className={s.small}>Our adjustments = beta grants and the {longDay('2026-12-04')} reset; they show only in ranges that reach back to them.</p>
        </section>

        <section className={s.card} aria-labelledby="eco-market">
          <h3 id="eco-market" className={s.cardTitle}>
            Black Market and trades
          </h3>
          <dl className={s.facts}>
            <dt>Trades started · finished</dt>
            <dd>
              {fmt(m.trades_started)} · {fmt(m.trades_done)}
              {split(real.market.trades_done, test?.market.trades_done)}
            </dd>
            <dt>Black Market orders placed</dt>
            <dd>
              {fmt(m.orders)}
              {split(real.market.orders, test?.market.orders)}
            </dd>
            <dt>Orders filled · items sold</dt>
            <dd>
              {fmt(m.fills)} · {fmt(m.sales)}
              {split(real.market.fills + real.market.sales, test ? test.market.fills + test.market.sales : 0)}
            </dd>
            <dt>Items listed</dt>
            <dd>
              {fmt(m.listings)}
              {split(real.market.listings, test?.market.listings)}
            </dd>
            <dt>Intercepts that changed hands</dt>
            <dd>
              {fmt(m.moved)}
              {split(real.market.moved, test?.market.moved)}
            </dd>
            <dt>Trade-ups</dt>
            <dd>
              {fmt(m.trade_ups)}
              {split(real.market.trade_ups, test?.market.trade_ups)}
            </dd>
          </dl>
          <p className={s.small}>
            {marketQuiet ? 'Nothing yet in these days. ' : ''}A trade or sale counts as real when either side is a real player.
          </p>
        </section>

        <section className={s.card} aria-labelledby="eco-members">
          <h3 id="eco-members" className={s.cardTitle}>
            Membership
          </h3>
          <dl className={s.facts}>
            <dt>Members now</dt>
            <dd>
              {fmt(cur.members.members)}
              {split(real.members.members, test?.members.members)}
            </dd>
            <dt className={s.factSub}>gifted: pass · lifetime</dt>
            <dd className={s.factSub}>
              {fmt(cur.members.gift_pass)} · {fmt(cur.members.gift_lifetime)}
            </dd>
            <dt className={s.factSub}>paid: pass · lifetime</dt>
            <dd className={s.factSub}>
              {fmt(cur.members.paid_pass)} · {fmt(cur.members.paid_lifetime)}
            </dd>
            <dt>Bought in these days</dt>
            <dd>
              {fmt(cur.members.bought)}
              {split(real.members.bought, test?.members.bought)}
            </dd>
            <dt>Store sales (before the store’s cut)</dt>
            <dd>US${cur.members.usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</dd>
            <dt>Refunds</dt>
            <dd>{fmt(cur.members.refunded)}</dd>
          </dl>
          <p className={s.small}>Store purchases only (test-store purchases left out). Who looked at or tapped membership is on the Play tab, per day.</p>
        </section>
      </div>

      <p className={s.small}>
        Days are New York time. Intercepts of a deleted account leave these numbers with it. The app’s Owner Console has the deeper Economy screen
        (tiers, leaders, item feed). Read in {fmt(eco.ms)} ms.
      </p>
    </>
  )
}

export default AdminEconomy
