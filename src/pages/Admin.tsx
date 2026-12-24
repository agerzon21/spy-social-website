/**
 * /admin: the owner's live stats (ADMIN-STATS-PAGE-1209). Unlisted: not in the nav or the sitemap, noindex here and
 * in vercel.json. The owner signs in with his normal SpySocial account; the numbers come from one owner-only RPC
 * (public.owner_stats), counts only. English only.
 * ADMIN-REAL-1210: the server sends every number as real / all / test. "Real players only" (the default, remembered in
 * localStorage) shows real; "Include test accounts" shows all, with each number split into real + test.
 * ADMIN-GAMES-1213: games by room (private / Play Online), a bar chart, and ranges up to all time. An older server answer
 * hides the three.
 * ADMIN-GROUPS-1213: friend groups per day (AdminGroups), hidden on an older server answer.
 * ADMIN-HUB-1214: the page is split into sections, one on screen at a time: Play (how people play), Economy (AdminEconomy,
 * its own read, public.owner_stats_economy, made when the tab is first opened) and Groups. The address keeps the section
 * (/admin#economy), so a link or a refresh opens it. Computer: the sections are a column on the left that stays in view;
 * phone: a bar under the site header that stays in view. Adding a section = one more entry in SECTIONS.
 * The Owner Hub's numbers (owner-numbers/numbers.py) live here too, from public.owner_stats_hub: step-by-step funnel,
 * language and how they found a game, heavy players (Play), Returning, Events (Opening Night), the growth target (Groups).
 * Part 2: Money, Online health, Safety and Membership (AdminOps), from public.owner_stats_ops; hidden until that is there.
 * Part 3: Costs & Revenue (AdminCosts), from public.owner_stats_costs; once it is there it takes Money's place (#money opens it).
 * Part 5: Marketing (AdminMarketing), from public.owner_stats_marketing: outreach to creators and their codes; hidden until that is there.
 * ADMIN-APP-1218: installable as a Home Screen app (lib/adminApp.ts, public/admin.webmanifest).
 * ADMIN-OUTREACH-1224: Outreach (AdminOutreach), the owner's tracker of creator outreach, over the same read as Marketing; the
 * page uses the whole window width while it is open.
 */
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Helmet } from 'react-helmet-async'
import DisplayHeading from '../components/ui/DisplayHeading'
import Eyebrow from '../components/ui/Eyebrow'
import ui from '../components/ui/ui.module.css'
import AdminEconomy from './AdminEconomy'
import AdminGamesChart from './AdminGamesChart'
import AdminGroups from './AdminGroups'
import { HubEvents, HubFound, HubGroups, HubHeavy, HubReturning, HubSteps } from './AdminHub'
import AdminCosts from './AdminCosts'
import AdminMarketing from './AdminMarketing'
import AdminOutreach from './AdminOutreach'
import { OpsMembership, OpsMoney, OpsOnline, OpsSafety } from './AdminOps'
import { loadCosts, type OwnerCosts } from '../lib/adminCosts'
import { loadHub, type OwnerHub } from '../lib/adminHub'
import { loadMarketing, type OwnerMarketing } from '../lib/adminMarketing'
import { loadOps, type OwnerOps } from '../lib/adminOps'
import { loadEconomy, type OwnerEconomy } from '../lib/adminEconomy'
import { EVENTS_FROM, GAMES_FROM, OLD_SERVER_RANGES, RANGE_KEY, chartDays, hasGroups, hasRooms, longDay, rangeLabel } from '../lib/adminStats'
import {
  IDLE_MS,
  RANGES,
  SHOW_KEY,
  adminClient,
  dayLabel,
  dayRows,
  funnelSteps,
  langName,
  loadStats,
  pct,
  statsViews,
  totals,
  type Funnel as FunnelData,
  type OwnerStats,
  type Range,
  type StatsSet,
} from '../lib/adminStats'
import { useAdminApp } from '../lib/adminApp'
import s from './Admin.module.css'

const MOCK = import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('mock')
/** Dev only (?mock&layout=tabs): option A of the owner's layout choice, the bar on top on a computer too. */
const LAYOUT_TABS = MOCK && new URLSearchParams(window.location.search).get('layout') === 'tabs'

/** The page's sections, in order. `ready` = this server answer has what the section shows. */
type SectionId = 'play' | 'returning' | 'economy' | 'groups' | 'events' | 'money' | 'costs' | 'online' | 'safety' | 'membership' | 'outreach' | 'marketing'
const SECTIONS: {
  id: SectionId
  label: string
  blurb: string
  ready: (st: OwnerStats, hub: OwnerHub | null, ops: OwnerOps | null, costs: OwnerCosts | null, marketing: OwnerMarketing | null) => boolean
}[] = [
  { id: 'play', label: 'Play', blurb: 'Sign-ups, games, where new players stop', ready: () => true },
  { id: 'returning', label: 'Returning', blurb: 'Who comes back: day 1, 3, 7, week vs week', ready: (_st, hub) => !!hub },
  { id: 'economy', label: 'Economy', blurb: 'Intercepts, Intel, Black Market, membership', ready: () => true },
  { id: 'groups', label: 'Groups', blurb: 'Friend groups and the growth target', ready: (st, hub) => hasGroups(st) || !!hub },
  { id: 'events', label: 'Events', blurb: 'Opening Night and Game Nights', ready: (_st, hub) => !!hub },
  { id: 'money', label: 'Money', blurb: 'Out per day against the ceiling, and in', ready: (_st, _hub, ops, costs) => !!ops && !costs },
  { id: 'costs', label: 'Costs & Revenue', blurb: 'This month, month by month, every line, where to trim', ready: (_st, _hub, _ops, costs) => !!costs },
  { id: 'online', label: 'Online health', blurb: 'Play Online searches, matches, waits', ready: (_st, _hub, ops) => !!ops },
  { id: 'safety', label: 'Safety', blurb: 'Cases, alerts, holds, drawing checks', ready: (_st, _hub, ops) => !!ops },
  { id: 'membership', label: 'Membership', blurb: 'Who saw the page, from where, who bought', ready: (_st, _hub, ops) => !!ops },
  { id: 'outreach', label: 'Outreach', blurb: 'Creators: good matches, replies, no, live', ready: (_st, _hub, _ops, _costs, marketing) => !!marketing },
  { id: 'marketing', label: 'Marketing', blurb: 'Emails to creators, replies, creator codes', ready: (_st, _hub, _ops, _costs, marketing) => !!marketing },
]
const sectionFromHash = (): SectionId => {
  const h = typeof window === 'undefined' ? '' : window.location.hash.slice(1).toLowerCase()
  return SECTIONS.find((x) => x.id === h)?.id ?? 'play'
}

/** What each funnel step's loss means, in words. */
const LOSS_WORDS: Record<string, string> = {
  first_run_done: 'opened the app never reached Home',
  into_room: 'reached Home never searched for or joined a room',
  finished_game: 'got into a room never finished a game',
}

const fmt = (n: number) => n.toLocaleString('en-US')

/** What the page shows: `cur` is the set on screen (real, or all when test accounts are included). */
type View = { cur: StatsSet; real: StatsSet; test: StatsSet | null; mixed: boolean; today: string; rooms: boolean }

/** The real + test split under a number, shown only while test accounts are included. */
const Split = ({ v, r, t }: { v: View; r: number | undefined; t: number | undefined }) =>
  v.mixed ? (
    <span className={s.split}>
      real {fmt(r ?? 0)} + <span className={s.testPart}>test {fmt(t ?? 0)}</span>
    </span>
  ) : null

const SignIn = ({ onDone }: { onDone: () => void }) => {
  const [email, setEmail] = useState(() => {
    try {
      return localStorage.getItem('ss-owner-stats-email') ?? ''
    } catch {
      return ''
    }
  })
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const fails = useRef(0)
  const [waitUntil, setWaitUntil] = useState(0)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (busy || Date.now() < waitUntil) return
    const sb = adminClient()
    if (!sb) {
      setError('This build has no Supabase keys.')
      return
    }
    setBusy(true)
    setError('')
    const { error: err } = await sb.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (err) {
      fails.current += 1
      if (fails.current >= 5) setWaitUntil(Date.now() + Math.min(300_000, 30_000 * 2 ** (fails.current - 5)))
      setError(/rate|too many/i.test(err.message) ? 'Too many tries. Wait a minute and try again.' : 'That email and password do not match.')
      return
    }
    try {
      localStorage.setItem('ss-owner-stats-email', email.trim())
    } catch {
      /* private mode: nothing to remember */
    }
    setPassword('')
    onDone()
  }

  const waiting = Date.now() < waitUntil
  return (
    <form className={s.signIn} onSubmit={submit}>
      <p className={s.muted}>Sign in with your SpySocial account. Only the owner account sees the numbers.</p>
      <label className={s.label}>
        Email
        <input className={s.input} type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className={s.label}>
        Password
        <input className={s.input} type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {error ? (
        <p className={s.error} role="alert">
          {error}
        </p>
      ) : null}
      <button className={`${ui.btn} ${ui.primary}`} type="submit" disabled={busy || waiting}>
        {busy ? 'Signing in…' : waiting ? 'Wait a moment' : 'Sign in'}
      </button>
      <p className={s.small}>The session ends when you close this tab, or after 30 minutes without activity.</p>
    </form>
  )
}

const Funnel = ({ v }: { v: View }) => {
  const f = v.cur.funnel
  const fr = v.real.funnel
  const ft = v.test?.funnel ?? null
  const part = (set: FunnelData | null, k: keyof FunnelData) => (set ? Number(set[k]) : 0)
  if (!f || f.opened === 0) return <p className={s.muted}>No new accounts in these days yet.</p>
  const { steps, worst } = funnelSteps(f)
  return (
    <>
      {worst && worst.lost > 0 ? (
        <p className={s.callout}>
          <strong>Biggest drop:</strong> {pct(worst.lost, worst.from.n)} of people who {LOSS_WORDS[worst.to.key]} (
          {fmt(worst.lost)} of {fmt(worst.from.n)}).
        </p>
      ) : null}
      <ol className={s.funnel}>
        {steps.map((st, i) => {
          const prev = i > 0 ? steps[i - 1] : null
          const isWorst = worst && worst.to.key === st.key
          return (
            <li key={st.key} className={s.step}>
              {prev ? (
                <p className={`${s.loss} ${isWorst ? s.lossWorst : ''}`}>
                  − {fmt(prev.n - st.n)} stopped here ({pct(prev.n - st.n, prev.n)})
                </p>
              ) : null}
              <div className={s.stepHead}>
                <span>{st.label}</span>
                <span className={s.stepNum}>
                  {fmt(st.n)} <span className={s.small}>{pct(st.n, f.opened)}</span>
                  <Split v={v} r={part(fr, st.key)} t={part(ft, st.key)} />
                </span>
              </div>
              <div className={s.bar} aria-hidden="true">
                <span style={{ width: `${Math.max(1.5, (100 * st.n) / f.opened)}%` }} />
              </div>
            </li>
          )
        })}
        <li className={s.step}>
          <div className={s.stepHead}>
            <span>Came back the next day</span>
            <span className={s.stepNum}>
              {fmt(f.came_back_d1)} <span className={s.small}>{pct(f.came_back_d1, f.opened)}</span>
              <Split v={v} r={part(fr, 'came_back_d1')} t={part(ft, 'came_back_d1')} />
            </span>
          </div>
          <div className={`${s.bar} ${s.barQuiet}`} aria-hidden="true">
            <span style={{ width: `${Math.max(1.5, (100 * f.came_back_d1) / f.opened)}%` }} />
          </div>
          <p className={s.small}>
            Of everyone who opened, not only those who played. {fmt(f.came_back_d1_finished)} of the {fmt(f.finished_game)} who finished a game came
            back the next day; {fmt(f.came_back_later)} came back on any later day.
          </p>
        </li>
      </ol>
      <p className={s.small}>
        Accounts made {f.from < EVENTS_FROM ? longDay(f.from) : dayLabel(f.from)} to {dayLabel(f.to)} (today is left out so “next day” can be counted; yesterday’s is still filling). Each
        step counts people who got at least that far.
        {f.from < EVENTS_FROM
          ? ` Steps are on record since ${longDay(EVENTS_FROM)}: accounts made before it only count as opened, so this drop looks bigger than it is.`
          : ''}
      </p>
    </>
  )
}

/** Days shown before "Show more", and how many more each tap adds. */
const FIRST_ROWS = 31
const MORE_ROWS = 90
/** `n` cells for what was not recorded yet on that day (not the same as 0). */
const none = (n: number) =>
  Array.from({ length: n }, (_, i) => (
    <td key={`none-${i}`}>
      <span>–</span>
    </td>
  ))

const Daily = ({ v }: { v: View }) => {
  const all = dayRows(v.cur, v.today)
  const [limit, setLimit] = useState(FIRST_ROWS)
  const rows = all.slice(0, limit)
  const left = all.length - rows.length
  const realBy = new Map(dayRows(v.real, v.today).map((r) => [r.day, r]))
  const testBy = new Map((v.test ? dayRows(v.test, v.today) : []).map((r) => [r.day, r]))
  return (
    <>
      <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Daily numbers">
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">
                New
                <span>saved · guest</span>
              </th>
              <th scope="col">
                Platform
                <span>iOS · Android · Web</span>
              </th>
              <th scope="col">
                Active
                <span>opened the app</span>
              </th>
              <th scope="col">
                Played
                <span>people</span>
              </th>
              <th scope="col">
                Games
                <span>Talk · Sketch</span>
              </th>
              {v.rooms ? (
                <>
                  <th scope="col">
                    Private
                    <span>games</span>
                  </th>
                  <th scope="col">
                    Online
                    <span>games</span>
                  </th>
                </>
              ) : null}
              <th scope="col">
                Back next day
                <span>of that day’s new</span>
              </th>
              <th scope="col">
                Membership
                <span>views · taps · bought</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const n = r.fresh
              const re = realBy.get(r.day)
              const te = testBy.get(r.day)
              return (
                <tr key={r.day}>
                  <th scope="row">
                    {dayLabel(r.day)}
                    {r.day.slice(0, 4) !== v.today.slice(0, 4) ? <span>{r.day.slice(0, 4)}</span> : null}
                    {r.isToday ? <span>today, so far</span> : null}
                  </th>
                  <td>
                    <b>{fmt(n?.new_total ?? 0)}</b>
                    <span>
                      {fmt(n?.new_saved ?? 0)} · {fmt(n?.new_guest ?? 0)}
                    </span>
                    <Split v={v} r={re?.fresh?.new_total} t={te?.fresh?.new_total} />
                  </td>
                  <td>
                    <span className={s.plain}>
                      {fmt(n?.ios ?? 0)} · {fmt(n?.android ?? 0)} · {fmt(n?.web ?? 0)}
                    </span>
                    {n?.unknown ? <span>{fmt(n.unknown)} unknown</span> : null}
                    {v.mixed ? (
                      <span className={s.split}>
                        <span className={s.testPart}>
                          test {fmt(te?.fresh?.ios ?? 0)} · {fmt(te?.fresh?.android ?? 0)} · {fmt(te?.fresh?.web ?? 0)}
                        </span>
                      </span>
                    ) : null}
                  </td>
                  {r.day < EVENTS_FROM ? (
                    none(1)
                  ) : (
                    <td>
                      <b>{fmt(r.active)}</b>
                      <Split v={v} r={re?.active} t={te?.active} />
                    </td>
                  )}
                  {r.day < GAMES_FROM ? (
                    none(v.rooms ? 4 : 2)
                  ) : (
                    <>
                      <td>
                        <b>{fmt(r.played)}</b>
                        <Split v={v} r={re?.played} t={te?.played} />
                      </td>
                      <td>
                        <b>{fmt(r.games)}</b>
                        <span>
                          {fmt(r.games_talk)} · {fmt(r.games_sketch)}
                        </span>
                        {r.games_room_unknown ? <span>{fmt(r.games_room_unknown)} in another room type</span> : null}
                        <Split v={v} r={re?.games} t={te?.games} />
                      </td>
                      {v.rooms ? (
                        <>
                          <td>
                            <b>{fmt(r.games_private ?? 0)}</b>
                            <Split v={v} r={re?.games_private} t={te?.games_private} />
                          </td>
                          <td>
                            <b>{fmt(r.games_online ?? 0)}</b>
                            <Split v={v} r={re?.games_online} t={te?.games_online} />
                          </td>
                        </>
                      ) : null}
                    </>
                  )}
                  <td>
                    {n && n.d1_back != null && !r.isToday && r.day >= EVENTS_FROM ? (
                      <>
                        <b>{pct(n.d1_back, n.new_total)}</b>
                        <span>
                          {fmt(n.d1_back)} of {fmt(n.new_total)}
                          {r.isYesterday ? ', so far' : ''}
                        </span>
                        <Split v={v} r={re?.fresh?.d1_back ?? 0} t={te?.fresh?.d1_back ?? 0} />
                      </>
                    ) : (
                      <span>–</span>
                    )}
                  </td>
                  {r.day < EVENTS_FROM ? (
                    none(1)
                  ) : (
                    <td>
                      <span className={s.plain}>
                        {fmt(r.member_views)} · {fmt(r.member_taps)} · <b>{fmt(r.purchases)}</b>
                      </span>
                      {v.mixed ? (
                        <span className={s.split}>
                          <span className={s.testPart}>
                            test {fmt(te?.member_views ?? 0)} · {fmt(te?.member_taps ?? 0)} · {fmt(te?.purchases ?? 0)}
                          </span>
                        </span>
                      ) : null}
                    </td>
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {left > 0 ? (
        <div className={s.more}>
          <button type="button" className={s.textBtn} onClick={() => setLimit(limit + MORE_ROWS)}>
            Show {fmt(Math.min(MORE_ROWS, left))} more days
          </button>
          {left > MORE_ROWS ? (
            <button type="button" className={s.textBtn} onClick={() => setLimit(all.length)}>
              Show all {fmt(all.length)} days
            </button>
          ) : null}
        </div>
      ) : null}
      <p className={s.small}>
        {fmt(rows.length)} of {fmt(all.length)} {all.length === 1 ? 'day' : 'days'}, newest first.
        {all.length && all[all.length - 1].day < EVENTS_FROM
          ? ` “–” = not recorded then: the app keeps activity since ${longDay(EVENTS_FROM)} and games since ${longDay(GAMES_FROM)}.`
          : ''}
      </p>
    </>
  )
}

type BarItem = { label: string; n: number; r?: number; t?: number }

const Bars = ({ items, of, v }: { items: BarItem[]; of: number; v: View }) => (
  <ul className={s.bars}>
    {items.map((it) => (
      <li key={it.label}>
        <div className={s.stepHead}>
          <span>{it.label}</span>
          <span className={s.stepNum}>
            {fmt(it.n)} <span className={s.small}>{pct(it.n, of)}</span>
            <Split v={v} r={it.r} t={it.t} />
          </span>
        </div>
        <div className={`${s.bar} ${s.barThin}`} aria-hidden="true">
          <span style={{ width: `${of > 0 ? Math.max(1.5, (100 * it.n) / of) : 0}%` }} />
        </div>
      </li>
    ))}
  </ul>
)

const SourcesView = ({ v }: { v: View }) => {
  const t = totals(v.cur, v.today)
  const tr = totals(v.real, v.today)
  const tt = v.test ? totals(v.test, v.today) : null
  const src = v.cur.sources
  const srcR = v.real.sources
  const srcT = v.test?.sources ?? null
  const langTotal = src.languages.reduce((n, l) => n + l.n, 0)
  const top = src.languages.slice(0, 6)
  const topCodes = new Set(top.map((l) => l.lang))
  const langOf = (set: typeof src | null, code: string) => set?.languages.find((l) => l.lang === code)?.n ?? 0
  const restOf = (set: typeof src | null) => (set?.languages ?? []).filter((l) => !topCodes.has(l.lang)).reduce((n, l) => n + l.n, 0)
  const rest = restOf(src)
  const friendsOf = (set: typeof src | null) => Object.values(set?.friend_adds ?? {}).reduce((n, x) => n + x, 0)
  const friends = friendsOf(src)
  type Fact = 'invite_shares' | 'joins_by_code' | 'joins_from_list' | 'creator_invites_claimed' | 'saved_email' | 'saved_google' | 'saved_apple'
  const fact = (label: string, k: Fact) => [
    <dt key={`${k}-t`}>{label}</dt>,
    <dd key={`${k}-d`}>
      {fmt(src[k])}
      <Split v={v} r={srcR[k]} t={srcT?.[k]} />
    </dd>,
  ]
  return (
    <div className={s.cards}>
      <section className={s.card}>
        <h3 className={s.cardTitle}>Platform of new accounts</h3>
        <Bars
          v={v}
          of={t.new_total}
          items={[
            { label: 'Web (play.spysocial.app)', n: t.web, r: tr.web, t: tt?.web },
            { label: 'Android', n: t.android, r: tr.android, t: tt?.android },
            { label: 'iPhone', n: t.ios, r: tr.ios, t: tt?.ios },
            ...(t.unknown ? [{ label: 'Unknown', n: t.unknown, r: tr.unknown, t: tt?.unknown }] : []),
          ]}
        />
      </section>
      <section className={s.card}>
        <h3 className={s.cardTitle}>App language of new accounts</h3>
        <Bars
          v={v}
          of={langTotal}
          items={[
            ...top.map((l) => ({ label: langName(l.lang), n: l.n, r: langOf(srcR, l.lang), t: langOf(srcT, l.lang) })),
            ...(rest ? [{ label: 'Other', n: rest, r: restOf(srcR), t: restOf(srcT) }] : []),
          ]}
        />
        <p className={s.small}>The closest thing we have to country: the app does not record where people are.</p>
      </section>
      <section className={s.card}>
        <h3 className={s.cardTitle}>Invites and friends</h3>
        <dl className={s.facts}>
          {fact('Invite links shared', 'invite_shares')}
          {fact('Joined a room by its code', 'joins_by_code')}
          {fact('Joined from the room list', 'joins_from_list')}
          <dt>Friends added</dt>
          <dd>
            {fmt(friends)}
            <Split v={v} r={friendsOf(srcR)} t={friendsOf(srcT)} />
          </dd>
          {fact('Creator invites claimed', 'creator_invites_claimed')}
        </dl>
        <p className={s.small}>Opening an invite link (/join/&lt;code&gt;) is not recorded yet; a code typed or opened in the app counts as “by its code”.</p>
      </section>
      <section className={s.card}>
        <h3 className={s.cardTitle}>How accounts were saved</h3>
        <dl className={s.facts}>
          {fact('Email', 'saved_email')}
          {fact('Google', 'saved_google')}
          {fact('Apple', 'saved_apple')}
        </dl>
        <p className={s.small}>Country and ad/store source: App Store Connect and Play Console have them for store installs; the web has none.</p>
      </section>
    </div>
  )
}

const Admin = () => {
  // ADMIN-APP-1218: the admin's own manifest and app tags while it is open (installable from the Home Screen).
  useAdminApp()
  const [signedIn, setSignedIn] = useState<boolean | null>(MOCK ? true : null)
  // Opens on 30 days, then on whatever was picked last on this device.
  const [range, setRange] = useState<Range>(() => {
    try {
      const kept = localStorage.getItem(RANGE_KEY)
      return RANGES.find((r) => String(r) === kept) ?? 30
    } catch {
      return 30
    }
  })
  const pickRange = (r: Range) => {
    setRange(r)
    try {
      localStorage.setItem(RANGE_KEY, String(r))
    } catch {
      /* private mode: the choice lasts for this visit */
    }
  }
  // Default: real players only. "Include test accounts" is remembered on this device.
  const [includeTest, setIncludeTest] = useState(() => {
    try {
      return localStorage.getItem(SHOW_KEY) === 'all'
    } catch {
      return false
    }
  })
  const pickShow = (all: boolean) => {
    setIncludeTest(all)
    try {
      localStorage.setItem(SHOW_KEY, all ? 'all' : 'real')
    } catch {
      /* private mode: the choice lasts for this visit */
    }
  }
  const [stats, setStats] = useState<OwnerStats | null>(null)
  const [state, setState] = useState<'idle' | 'loading' | 'not_owner' | 'error'>('idle')
  const [detail, setDetail] = useState('')

  // The section on screen follows the address (#play, #economy, #groups): links, refresh and Back all work.
  const [section, setSection] = useState<SectionId>(sectionFromHash)
  const hubBox = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onHash = () => setSection(sectionFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const pickSection = (id: SectionId) => {
    if (id !== section) window.history.pushState(null, '', `#${id}`)
    setSection(id)
    // Scrolled down into a long section: the next one starts at its top.
    const top = hubBox.current ? hubBox.current.getBoundingClientRect().top + window.scrollY - 72 : 0
    if (window.scrollY > top) window.scrollTo({ top })
  }

  // The Owner Hub's numbers: one read with the page's, not tied to the range (fixed windows, real players only).
  const [hub, setHub] = useState<OwnerHub | null>(null)
  const loadHubNow = useCallback(async () => {
    const r = await loadHub()
    if (r.ok) setHub(r.hub)
    else if (r.reason === 'missing') setHub(null)
  }, [])

  // Money, Online health, Safety, Membership: one read per range. A failed read keeps what is on screen.
  const [ops, setOps] = useState<OwnerOps | null>(null)
  const [opsFailed, setOpsFailed] = useState('')
  const opsAsked = useRef(0)
  const loadOpsNow = useCallback(async (days: Range) => {
    const id = ++opsAsked.current
    const r = await loadOps(days)
    if (id !== opsAsked.current) return
    setOpsFailed(r.ok || r.reason === 'missing' ? '' : r.detail || 'Try Refresh.')
    if (r.ok) setOps(r.ops)
    else if (r.reason === 'missing') setOps(null)
  }, [])

  // Costs & Revenue: one small read, not tied to the range.
  const [costs, setCosts] = useState<OwnerCosts | null>(null)
  const loadCostsNow = useCallback(async () => {
    const r = await loadCosts()
    if (r.ok) setCosts(r.costs)
    else if (r.reason === 'missing') setCosts(null)
  }, [])

  // Marketing: one small read, not tied to the range; read again after each change on it.
  const [marketing, setMarketing] = useState<OwnerMarketing | null>(null)
  const marketingAsked = useRef(0)
  const loadMarketingNow = useCallback(async () => {
    const id = ++marketingAsked.current
    const r = await loadMarketing()
    if (id !== marketingAsked.current) return
    if (r.ok) setMarketing(r.marketing)
    else if (r.reason === 'missing') setMarketing(null)
  }, [])

  // The Economy tab's own read: made the first time the tab is open for a range, kept while switching tabs.
  const [eco, setEco] = useState<{ range: Range; data: OwnerEconomy } | null>(null)
  const [ecoTried, setEcoTried] = useState<Range | null>(null)
  const [ecoState, setEcoState] = useState<'idle' | 'loading' | 'missing' | 'error'>('idle')
  const [ecoDetail, setEcoDetail] = useState('')
  const ecoAsked = useRef(0)
  const loadEco = useCallback(async (days: Range) => {
    const id = ++ecoAsked.current
    setEcoTried(days)
    setEcoState('loading')
    const r = await loadEconomy(days)
    if (id !== ecoAsked.current) return
    if (r.ok) {
      setEco({ range: days, data: r.eco })
      setEcoState('idle')
    } else if (r.reason === 'signed_out') {
      setSignedIn(false)
      setEcoState('idle')
    } else if (r.reason === 'not_owner') {
      setState('not_owner')
      setEcoState('idle')
    } else {
      setEcoState(r.reason)
      setEcoDetail(r.detail ?? '')
    }
  }, [])

  useEffect(() => {
    if (MOCK) return
    const sb = adminClient()
    if (!sb) {
      setSignedIn(false)
      return
    }
    sb.auth.getSession().then(({ data }) => setSignedIn(!!data.session))
    const { data: sub } = sb.auth.onAuthStateChange((_e, session) => setSignedIn(!!session))
    return () => sub.subscription.unsubscribe()
  }, [])

  const signOut = useCallback(async () => {
    setStats(null)
    setState('idle')
    setEco(null)
    setEcoTried(null)
    setHub(null)
    setOps(null)
    setCosts(null)
    setMarketing(null)
    setEcoState('idle')
    await adminClient()?.auth.signOut({ scope: 'local' })
    setSignedIn(false)
  }, [])

  // 30 minutes without activity: signed out.
  useEffect(() => {
    if (!signedIn || MOCK) return
    let timer = window.setTimeout(signOut, IDLE_MS)
    const poke = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(signOut, IDLE_MS)
    }
    const evs = ['pointerdown', 'keydown', 'scroll'] as const
    evs.forEach((e) => window.addEventListener(e, poke, { passive: true }))
    return () => {
      window.clearTimeout(timer)
      evs.forEach((e) => window.removeEventListener(e, poke))
    }
  }, [signedIn, signOut])

  // Phone: the bar slides so the open section's button is in view (a link to the last one would open with it off screen).
  useEffect(() => {
    const on = hubBox.current?.querySelector<HTMLElement>('nav a[aria-current="page"]')
    const list = on?.closest('ul')
    if (on && list) list.scrollLeft += on.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - on.offsetWidth) / 2
    // Computer: on a low window the list scrolls in itself; the open section is brought into view there too.
    const rail = on?.closest('nav')
    if (on && rail && rail.scrollHeight > rail.clientHeight) {
      const [a, r] = [on.getBoundingClientRect(), rail.getBoundingClientRect()]
      if (a.bottom > r.bottom) rail.scrollTop += a.bottom - r.bottom + 8
      else if (a.top < r.top) rail.scrollTop -= r.top - a.top + 8
    }
  }, [section, stats, hub, ops, costs, marketing])

  const rooms = !!stats && hasRooms(stats)
  const ranges = stats && !rooms ? OLD_SERVER_RANGES : RANGES
  // An older server has no 90 days or all time: go back to the longest it has.
  useEffect(() => {
    if (stats && !rooms && !OLD_SERVER_RANGES.includes(range)) setRange(30)
  }, [stats, rooms, range])

  const asked = useRef(0)
  const load = useCallback(async (days: Range) => {
    const id = ++asked.current
    setState('loading')
    const r = await loadStats(days)
    if (id !== asked.current) return // a newer range was picked meanwhile
    if (r.ok) {
      setStats(r.stats)
      setState('idle')
    } else if (r.reason === 'signed_out') {
      setSignedIn(false)
      setState('idle')
    } else {
      setState(r.reason)
      setDetail(r.detail ?? '')
    }
  }, [])

  useEffect(() => {
    if (signedIn) load(range)
  }, [signedIn, range, load])

  useEffect(() => {
    if (signedIn) loadHubNow()
  }, [signedIn, loadHubNow])

  useEffect(() => {
    if (signedIn) loadOpsNow(range)
  }, [signedIn, range, loadOpsNow])

  useEffect(() => {
    if (signedIn) loadCostsNow()
  }, [signedIn, loadCostsNow])

  useEffect(() => {
    if (signedIn) loadMarketingNow()
  }, [signedIn, loadMarketingNow])

  useEffect(() => {
    if (signedIn && section === 'economy' && ecoTried !== range) loadEco(range)
  }, [signedIn, section, range, ecoTried, loadEco])

  const refresh = () => {
    load(range)
    loadHubNow()
    loadOpsNow(range)
    loadCostsNow()
    loadMarketingNow()
    if (section === 'economy') loadEco(range)
    else setEcoTried(null) // the Economy tab reads again when it is next opened
  }

  const sections = stats ? SECTIONS.filter((x) => x.ready(stats, hub, ops, costs, marketing)) : SECTIONS
  const wanted: SectionId = section === 'money' && costs ? 'costs' : section
  const shown: SectionId = sections.some((x) => x.id === wanted) ? wanted : 'play'
  const views = stats ? statsViews(stats) : null
  const canSplit = !!views?.all
  const view: View | null =
    stats && views
      ? {
          cur: includeTest && views.all ? views.all : views.real,
          real: views.real,
          test: views.test,
          mixed: includeTest && !!views.all,
          today: stats.today,
          rooms,
        }
      : null
  const t = view ? totals(view.cur, view.today) : null
  const tr = view ? totals(view.real, view.today) : null
  const tt = view?.test ? totals(view.test, view.today) : null
  const fn = view?.cur.funnel ? funnelSteps(view.cur.funnel) : null
  const allTime = !!stats && stats.days > 90
  const games =
    view && rooms
      ? chartDays(view.cur.activity_by_day, view.mixed && view.test ? new Map(view.test.activity_by_day.map((a) => [a.day, a.games])) : null, GAMES_FROM)
      : []

  return (
    <div className={s.page}>
      <Helmet>
        <title>Stats · SpySocial</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className={`${ui.wrap} ${signedIn && stats && shown === 'outreach' ? s.wrapWide : ''}`}>
        <header className={s.head}>
          <Eyebrow>Owner only</Eyebrow>
          <DisplayHeading as="h1" size={3}>
            Owner stats
          </DisplayHeading>
          {signedIn ? (
            <div className={s.controls}>
              <div className={s.ranges} role="group" aria-label="Which accounts">
                <button type="button" className={s.range} aria-pressed={!includeTest} onClick={() => pickShow(false)}>
                  Real players only
                </button>
                <button
                  type="button"
                  className={`${s.range} ${s.rangeTest}`}
                  aria-pressed={includeTest}
                  onClick={() => pickShow(true)}
                  disabled={!!stats && !canSplit}
                  title={stats && !canSplit ? 'Needs the server update (ADMIN-REAL-1210)' : undefined}
                >
                  Include test accounts
                </button>
              </div>
              <div className={s.ranges} role="group" aria-label="Days">
                {ranges.map((r) => (
                  <button key={r} type="button" className={s.range} aria-pressed={range === r} onClick={() => pickRange(r)}>
                    {rangeLabel(r)}
                  </button>
                ))}
              </div>
              <button type="button" className={s.textBtn} onClick={refresh} disabled={state === 'loading' || ecoState === 'loading'}>
                {state === 'loading' || ecoState === 'loading' ? 'Loading…' : 'Refresh'}
              </button>
              {!MOCK ? (
                <button type="button" className={s.textBtn} onClick={signOut}>
                  Sign out
                </button>
              ) : null}
            </div>
          ) : null}
        </header>

        {signedIn === false ? <SignIn onDone={() => setSignedIn(true)} /> : null}

        {state === 'not_owner' ? (
          <p className={s.callout}>This account is not the owner account. Sign out and sign in with the owner’s account.</p>
        ) : null}
        {state === 'error' ? <p className={s.callout}>Couldn’t load the numbers. {detail}</p> : null}

        {signedIn && stats && view && t && tr ? (
          <div ref={hubBox} className={`${s.hub} ${LAYOUT_TABS ? s.hubTabs : ''}`}>
            <nav className={s.rail} aria-label="Sections">
              <ul className={s.railList}>
                {sections.map((x) => (
                  <li key={x.id}>
                    <a
                      href={`#${x.id}`}
                      className={s.railLink}
                      aria-current={shown === x.id ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault()
                        pickSection(x.id)
                      }}
                    >
                      <span className={s.railLabel}>{x.label}</span>
                      <span className={s.railBlurb}>{x.blurb}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className={s.railNow}>
                {view.mixed ? 'Test accounts included' : 'Real players only'} · {rangeLabel(range)}
              </p>
            </nav>
            <div className={s.panel}>
              {opsFailed ? (
                <p className={s.callout}>
                  Couldn’t load Money, Online health, Safety and Membership{ops ? '; what they show is from the last read that worked' : ''}. {opsFailed}
                </p>
              ) : null}
              {shown === 'play' ? (
                <>
                  {view.mixed && tt ? (
                    <p className={s.testNote} role="status">
                      <strong>Test accounts included.</strong> Every number below is real players + <span className={s.testPart}>test accounts</span> (our
                      QA guests, the test fleet, bots, staff and owner accounts). In these {stats.days} days that adds {fmt(tt.new_total)} test sign-ups and{' '}
                      {fmt(tt.games)} games with no real player.
                    </p>
                  ) : null}
                  <p className={s.tldr}>
                    <strong>
                      {allTime ? `All time, since ${longDay(stats.history_from ?? stats.today)}` : `Last ${stats.days} days`}, {view.mixed ? 'everyone' : 'real players only'}:
                    </strong>{' '}
                    {fmt(t.new_total)} new accounts{' '}
                    {view.mixed && tt ? (
                      <>
                        (real {fmt(tr.new_total)} + <span className={s.testPart}>test {fmt(tt.new_total)}</span>; {fmt(t.new_saved)} saved, {fmt(t.new_guest)}{' '}
                        guests)
                      </>
                    ) : (
                      <>
                        ({fmt(t.new_saved)} saved, {fmt(t.new_guest)} guests)
                      </>
                    )}
                    , {pct(t.d1_back, t.d1_base)} came back the next day, {fmt(t.games)} games
                    {view.mixed && tt ? (
                      <>
                        {' '}
                        (real {fmt(tr.games)} + <span className={s.testPart}>test {fmt(tt.games)}</span>)
                      </>
                    ) : null}
                    {rooms ? `: ${fmt(t.gamesPrivate)} in private rooms, ${fmt(t.gamesOnline)} in Play Online; ` : ', '}
                    {fmt(t.purchases)} {t.purchases === 1 ? 'purchase' : 'purchases'}.
                    {fn?.worst && fn.worst.lost > 0 ? (
                      <>
                        {' '}
                        Biggest drop: {pct(fn.worst.lost, fn.worst.from.n)} of people who {LOSS_WORDS[fn.worst.to.key]}.
                      </>
                    ) : null}
                    {!view.mixed && tt ? (
                      <span className={s.hiddenLine}>
                        Test accounts hidden: {fmt(tt.new_total)} sign-ups and {fmt(tt.games)} games with no real player. Tap “Include test accounts” to see
                        them.
                      </span>
                    ) : null}
                  </p>

                  <section className={s.section} aria-labelledby="adm-funnel">
                    <h2 id="adm-funnel" className={s.h2}>
                      Where people stop
                    </h2>
                    <Funnel v={view} />
                  </section>

                  {hub ? <HubSteps hub={hub} /> : null}

                  <section className={s.section} aria-labelledby="adm-daily">
                    <h2 id="adm-daily" className={s.h2}>
                      Day by day
                    </h2>
                    {games.length ? <AdminGamesChart days={games} today={view.today} asked={stats.days} /> : null}
                    <Daily key={stats.days} v={view} />
                    {hub ? <HubHeavy hub={hub} /> : null}
                  </section>

                  <section className={s.section} aria-labelledby="adm-src">
                    <h2 id="adm-src" className={s.h2}>
                      Where people come from
                    </h2>
                    <SourcesView v={view} />
                  </section>

                  {hub ? <HubFound hub={hub} /> : null}
                </>
              ) : null}

              {shown === 'groups' ? (
                <>
                  {view.mixed && tt ? (
                    <p className={s.testNote} role="status">
                      <strong>Test accounts included.</strong> Every number below is real players + <span className={s.testPart}>test accounts</span> (our
                      QA guests, the test fleet, bots, staff and owner accounts). In these {stats.days} days that adds {fmt(tt.new_total)} test sign-ups and{' '}
                      {fmt(tt.games)} games with no real player.
                    </p>
                  ) : null}
                  {hub ? <HubGroups hub={hub} /> : null}
                  {hasGroups(stats) ? (
                    <section className={s.section} aria-labelledby="adm-groups">
                      <h2 id="adm-groups" className={s.h2}>
                        Friend groups
                      </h2>
                      <AdminGroups key={stats.days} cur={view.cur} real={view.real} test={view.mixed ? view.test : null} today={view.today} live={stats.groups_live !== false} days={stats.days} />
                    </section>
                  ) : null}
                </>
              ) : null}

              {shown === 'returning' && hub ? <HubReturning hub={hub} /> : null}
              {shown === 'events' && hub ? <HubEvents hub={hub} /> : null}
              {shown === 'money' && ops ? <OpsMoney ops={ops} /> : null}
              {shown === 'costs' && costs ? <AdminCosts costs={costs} onSaved={loadCostsNow} /> : null}
              {shown === 'online' && ops ? <OpsOnline key={ops.days} ops={ops} mixed={includeTest} /> : null}
              {shown === 'safety' && ops ? <OpsSafety key={ops.days} ops={ops} /> : null}
              {shown === 'membership' && ops ? <OpsMembership ops={ops} mixed={includeTest} /> : null}
              {shown === 'outreach' && marketing ? <AdminOutreach marketing={marketing} onSaved={loadMarketingNow} /> : null}
              {shown === 'marketing' && marketing ? <AdminMarketing marketing={marketing} mixed={includeTest} onSaved={loadMarketingNow} /> : null}

              {shown === 'economy' ? (
                <section aria-label="Economy">
                  {ecoState === 'missing' ? (
                    <p className={s.callout}>
                      The Economy numbers arrive with their server step (ADMIN-HUB-1214), which is not applied yet. Play and Groups work as before.
                    </p>
                  ) : null}
                  {ecoState === 'error' ? <p className={s.callout}>Couldn’t load the Economy numbers. {ecoDetail}</p> : null}
                  {ecoState === 'loading' && !eco ? <p className={s.muted}>Loading the Economy numbers…</p> : null}
                  {eco && ecoState !== 'missing' ? <AdminEconomy key={eco.data.days} eco={eco.data} mixed={includeTest} /> : null}
                </section>
              ) : shown === 'play' || shown === 'groups' ? (
                <p className={s.small}>
                  {view.mixed
                    ? 'Test accounts are included and shown as “test” in each number. '
                    : canSplit && tt
                      ? `Real players only: test, bot, staff and owner accounts are left out (${fmt(tt.new_total)} test sign-ups in these days are hidden). `
                      : 'Test, bot and staff accounts are left out. '}
                  QA guests made today join the test list with the nightly run, so until then they count as real. Days are New York time{rooms ? '; a day is final 14 days after it and is then kept for good' : ''}. “Active” = anyone who used the app that day; “Played” = took a
                  seat in a game. Parts marked “since launch” come from the Owner Hub’s own queries and ignore the range and the test switch. Read in {stats.ms} ms{hub ? ` + ${hub.ms} ms` : ''}
                  {MOCK ? ' (made-up numbers; the Hub parts are the real counts of Dec 14)' : ''}.
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default Admin
