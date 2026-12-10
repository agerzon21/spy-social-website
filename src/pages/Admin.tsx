/**
 * /admin: the owner's live stats (ADMIN-STATS-PAGE-1209). Unlisted: not in the nav or the sitemap, noindex here and
 * in vercel.json. The owner signs in with his normal SpySocial account; the numbers come from one owner-only RPC
 * (public.owner_stats), counts only. Test, bot and staff accounts are left out on the server. English only.
 */
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Helmet } from 'react-helmet-async'
import DisplayHeading from '../components/ui/DisplayHeading'
import Eyebrow from '../components/ui/Eyebrow'
import ui from '../components/ui/ui.module.css'
import {
  IDLE_MS,
  RANGES,
  adminClient,
  dayLabel,
  dayRows,
  funnelSteps,
  langName,
  loadStats,
  pct,
  totals,
  type OwnerStats,
  type Range,
} from '../lib/adminStats'
import s from './Admin.module.css'

const MOCK = import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('mock')

/** What each funnel step's loss means, in words. */
const LOSS_WORDS: Record<string, string> = {
  first_run_done: 'opened the app never reached Home',
  into_room: 'reached Home never searched for or joined a room',
  finished_game: 'got into a room never finished a game',
}

const fmt = (n: number) => n.toLocaleString('en-US')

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

const Funnel = ({ stats }: { stats: OwnerStats }) => {
  const f = stats.funnel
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
        Accounts made {dayLabel(f.from)} to {dayLabel(f.to)} (today is left out so “next day” can be counted; yesterday’s is still filling). Each
        step counts people who got at least that far.
      </p>
    </>
  )
}

const Daily = ({ stats }: { stats: OwnerStats }) => {
  const rows = dayRows(stats)
  return (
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
            return (
              <tr key={r.day}>
                <th scope="row">
                  {dayLabel(r.day)}
                  {r.isToday ? <span>today, so far</span> : null}
                </th>
                <td>
                  <b>{fmt(n?.new_total ?? 0)}</b>
                  <span>
                    {fmt(n?.new_saved ?? 0)} · {fmt(n?.new_guest ?? 0)}
                  </span>
                </td>
                <td>
                  <span className={s.plain}>
                    {fmt(n?.ios ?? 0)} · {fmt(n?.android ?? 0)} · {fmt(n?.web ?? 0)}
                  </span>
                  {n?.unknown ? <span>{fmt(n.unknown)} unknown</span> : null}
                </td>
                <td>
                  <b>{fmt(r.active)}</b>
                </td>
                <td>
                  <b>{fmt(r.played)}</b>
                </td>
                <td>
                  <b>{fmt(r.games)}</b>
                  <span>
                    {fmt(r.games_talk)} · {fmt(r.games_sketch)}
                  </span>
                </td>
                <td>
                  {n && n.d1_back != null && !r.isToday ? (
                    <>
                      <b>{pct(n.d1_back, n.new_total)}</b>
                      <span>
                        {fmt(n.d1_back)} of {fmt(n.new_total)}
                        {r.isYesterday ? ', so far' : ''}
                      </span>
                    </>
                  ) : (
                    <span>–</span>
                  )}
                </td>
                <td>
                  <span className={s.plain}>
                    {fmt(r.member_views)} · {fmt(r.member_taps)} · <b>{fmt(r.purchases)}</b>
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const Bars = ({ items, of }: { items: { label: string; n: number }[]; of: number }) => (
  <ul className={s.bars}>
    {items.map((it) => (
      <li key={it.label}>
        <div className={s.stepHead}>
          <span>{it.label}</span>
          <span className={s.stepNum}>
            {fmt(it.n)} <span className={s.small}>{pct(it.n, of)}</span>
          </span>
        </div>
        <div className={`${s.bar} ${s.barThin}`} aria-hidden="true">
          <span style={{ width: `${of > 0 ? Math.max(1.5, (100 * it.n) / of) : 0}%` }} />
        </div>
      </li>
    ))}
  </ul>
)

const SourcesView = ({ stats }: { stats: OwnerStats }) => {
  const t = totals(stats)
  const src = stats.sources
  const langTotal = src.languages.reduce((n, l) => n + l.n, 0)
  const top = src.languages.slice(0, 6)
  const rest = src.languages.slice(6).reduce((n, l) => n + l.n, 0)
  const friends = Object.entries(src.friend_adds ?? {}).reduce((n, [, v]) => n + v, 0)
  return (
    <div className={s.cards}>
      <section className={s.card}>
        <h3 className={s.cardTitle}>Platform of new accounts</h3>
        <Bars
          of={t.new_total}
          items={[
            { label: 'Web (play.spysocial.app)', n: t.web },
            { label: 'Android', n: t.android },
            { label: 'iPhone', n: t.ios },
            ...(t.unknown ? [{ label: 'Unknown', n: t.unknown }] : []),
          ]}
        />
      </section>
      <section className={s.card}>
        <h3 className={s.cardTitle}>App language of new accounts</h3>
        <Bars of={langTotal} items={[...top.map((l) => ({ label: langName(l.lang), n: l.n })), ...(rest ? [{ label: 'Other', n: rest }] : [])]} />
        <p className={s.small}>The closest thing we have to country: the app does not record where people are.</p>
      </section>
      <section className={s.card}>
        <h3 className={s.cardTitle}>Invites and friends</h3>
        <dl className={s.facts}>
          <dt>Invite links shared</dt>
          <dd>{fmt(src.invite_shares)}</dd>
          <dt>Joined a room by its code</dt>
          <dd>{fmt(src.joins_by_code)}</dd>
          <dt>Joined from the room list</dt>
          <dd>{fmt(src.joins_from_list)}</dd>
          <dt>Friends added</dt>
          <dd>{fmt(friends)}</dd>
          <dt>Creator invites claimed</dt>
          <dd>{fmt(src.creator_invites_claimed)}</dd>
        </dl>
        <p className={s.small}>Opening an invite link (/join/&lt;code&gt;) is not recorded yet; a code typed or opened in the app counts as “by its code”.</p>
      </section>
      <section className={s.card}>
        <h3 className={s.cardTitle}>How accounts were saved</h3>
        <dl className={s.facts}>
          <dt>Email</dt>
          <dd>{fmt(src.saved_email)}</dd>
          <dt>Google</dt>
          <dd>{fmt(src.saved_google)}</dd>
          <dt>Apple</dt>
          <dd>{fmt(src.saved_apple)}</dd>
        </dl>
        <p className={s.small}>Country and ad/store source: App Store Connect and Play Console have them for store installs; the web has none.</p>
      </section>
    </div>
  )
}

const Admin = () => {
  const [signedIn, setSignedIn] = useState<boolean | null>(MOCK ? true : null)
  const [range, setRange] = useState<Range>(7)
  const [stats, setStats] = useState<OwnerStats | null>(null)
  const [state, setState] = useState<'idle' | 'loading' | 'not_owner' | 'error'>('idle')
  const [detail, setDetail] = useState('')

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

  const load = useCallback(async (days: Range) => {
    setState('loading')
    const r = await loadStats(days)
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

  const t = stats ? totals(stats) : null
  const fn = stats?.funnel ? funnelSteps(stats.funnel) : null

  return (
    <div className={s.page}>
      <Helmet>
        <title>Stats · SpySocial</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className={ui.wrap}>
        <header className={s.head}>
          <Eyebrow>Owner only</Eyebrow>
          <DisplayHeading as="h1" size={3}>
            How people play
          </DisplayHeading>
          {signedIn ? (
            <div className={s.controls}>
              <div className={s.ranges} role="group" aria-label="Days">
                {RANGES.map((r) => (
                  <button key={r} type="button" className={s.range} aria-pressed={range === r} onClick={() => setRange(r)}>
                    {r} days
                  </button>
                ))}
              </div>
              <button type="button" className={s.textBtn} onClick={() => load(range)} disabled={state === 'loading'}>
                {state === 'loading' ? 'Loading…' : 'Refresh'}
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

        {signedIn && stats && t ? (
          <>
            <p className={s.tldr}>
              <strong>Last {stats.days} days:</strong> {fmt(t.new_total)} new accounts ({fmt(t.new_saved)} saved, {fmt(t.new_guest)} guests),{' '}
              {pct(t.d1_back, t.d1_base)} came back the next day, {fmt(t.games)} games, {fmt(t.purchases)}{' '}
              {t.purchases === 1 ? 'purchase' : 'purchases'}.
              {fn?.worst && fn.worst.lost > 0 ? (
                <>
                  {' '}
                  Biggest drop: {pct(fn.worst.lost, fn.worst.from.n)} of people who {LOSS_WORDS[fn.worst.to.key]}.
                </>
              ) : null}
            </p>

            <section className={s.section} aria-labelledby="adm-funnel">
              <h2 id="adm-funnel" className={s.h2}>
                Where people stop
              </h2>
              <Funnel stats={stats} />
            </section>

            <section className={s.section} aria-labelledby="adm-daily">
              <h2 id="adm-daily" className={s.h2}>
                Day by day
              </h2>
              <Daily stats={stats} />
            </section>

            <section className={s.section} aria-labelledby="adm-src">
              <h2 id="adm-src" className={s.h2}>
                Where people come from
              </h2>
              <SourcesView stats={stats} />
            </section>

            <p className={s.small}>
              Test, bot and staff accounts are left out. Days are New York time. “Active” = anyone who used the app that day; “Played” = took a
              seat in a game. Read in {stats.ms} ms{MOCK ? ' (made-up numbers)' : ''}.
            </p>
          </>
        ) : null}
      </div>
    </div>
  )
}

export default Admin
