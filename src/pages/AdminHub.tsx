/**
 * The Owner Hub's numbers inside /admin (ADMIN-HUB-1214), from public.owner_stats_hub (numbers.py's queries, /admin's test
 * list). Pieces: HubSteps + HubFound + HubHeavy on Play, HubReturning (its own section), HubEvents (its own section),
 * HubGroups on Groups. Fixed windows (since launch / last 14 days), real players only; each piece says so.
 */
import { dayLabel, pct, shiftDay } from '../lib/adminStats'
import { HUB_STEPS, NIGHTS, hubFunnelTotals, type OwnerHub } from '../lib/adminHub'
import s from './Admin.module.css'

const fmt = (n: number) => Number(n).toLocaleString('en-US')
const of = (a: number, b: number) => `${fmt(a)} of ${fmt(b)} (${pct(a, b)})`
const short = (iso: string) => dayLabel(iso).replace(/^\w+, /, '')
const FIXED = 'Real players only, since launch (Tue Dec 8), New York days; the range and the test switch above do not change it.'

/** Where new players stop, step by step, per sign-up day (the Hub's table). */
export const HubSteps = ({ hub }: { hub: OwnerHub }) => {
  const rows = hub.funnel
  if (!rows.length) return null
  const t = hubFunnelTotals(rows, hub.today)
  const drops = HUB_STEPS.slice(2).map((st, i) => {
    const prev = HUB_STEPS[i + 1]
    const a = t[prev.key as keyof typeof t]
    const b = t[st.key as keyof typeof t]
    return { from: prev, to: st, a, b, lost: a ? (a - b) / a : 0 }
  })
  const big = drops.reduce((x, y) => (y.lost > x.lost ? y : x), drops[0])
  return (
    <section className={s.section} aria-labelledby="hub-steps">
      <h2 id="hub-steps" className={s.h2}>
        Where new players stop, step by step
      </h2>
      {big && big.a > 0 ? (
        <p className={s.callout}>
          <strong>Biggest drop since launch:</strong> {fmt(big.a)} new players got to “{big.from.label.toLowerCase()}”, only {fmt(big.b)} to “
          {big.to.label.toLowerCase()}”, so {Math.round(100 * big.lost)}% stop at this step.
        </p>
      ) : null}
      {t.tried_no_game > 0 ? (
        <div className={s.leak}>
          <h3 className={s.cardTitle}>
            {fmt(t.tried_no_game)} tried and never played a game. Where they were:
          </h3>
          <dl className={s.facts}>
            <dt>Searched Play Online, never in a private room</dt>
            <dd>{fmt(t.stop_search)}</dd>
            <dt>Alone in a room</dt>
            <dd>{fmt(t.stop_alone)}</dd>
            <dt>In a room with one other person (a game needs 3)</dt>
            <dd>{fmt(t.stop_pair)}</dd>
            {t.stop_other > 0 ? (
              <>
                <dt>Other</dt>
                <dd>{fmt(t.stop_other)}</dd>
              </>
            ) : null}
          </dl>
          <p className={s.small}>
            {fmt(t.searched_no_game)} of them searched Play Online at some point; {fmt(t.room_no_game)} reached a private room’s lobby that never started a game.
          </p>
        </div>
      ) : null}
      <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Where new players stop, per sign-up day">
        <table className={`${s.table} ${s.hubTable}`}>
          <thead>
            <tr>
              <th scope="col">Sign-up day</th>
              {rows.map((r) => (
                <th scope="col" key={r.day}>
                  {short(r.day)}
                  {r.day === hub.today ? <span>so far</span> : null}
                </th>
              ))}
              <th scope="col">All</th>
            </tr>
          </thead>
          <tbody>
            {HUB_STEPS.map((st) => (
              <tr key={st.key}>
                <th scope="row">{st.label}</th>
                {rows.map((r) => (
                  <td key={r.day}>
                    <b>{fmt(r[st.key] as number)}</b>
                    {st.key !== 'new' ? <span>{pct(r[st.key] as number, r.new)}</span> : null}
                  </td>
                ))}
                <td>
                  <b>{fmt(t[st.key as keyof typeof t])}</b>
                  {st.key !== 'new' ? <span>{pct(t[st.key as keyof typeof t], t.new)}</span> : null}
                </td>
              </tr>
            ))}
            <tr>
              <th scope="row">Came back the next day</th>
              {rows.map((r) => (
                <td key={r.day}>
                  {r.day < hub.today ? (
                    <>
                      <b>{fmt(r.back)}</b>
                      <span>{pct(r.back, r.new)}</span>
                    </>
                  ) : (
                    <span>tomorrow</span>
                  )}
                </td>
              ))}
              <td>
                <b>{fmt(t.back)}</b>
                <span>{pct(t.back, t.backBase)}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.small}>
        Tutorial: {fmt(t.tut_try)} of the {fmt(t.new)} new players started it, {fmt(t.tut_pass)} finished it. Of those who started a search or joined a
        room, {fmt(t.tried_no_game)} did not get to finish a game. Each step counts players who did it at least once since signing up; the small % is out
        of that day’s sign-ups. “Opened the app” here = reached Home. {FIXED}
      </p>
    </section>
  )
}

/** App language and how new players found a game or saved (the Hub's two lists). */
export const HubFound = ({ hub }: { hub: OwnerHub }) => {
  const j = hub.join
  const total = hub.lang.reduce((a, l) => a + Number(l.n), 0)
  const LANG: Record<string, string> = { en: 'English', es: 'Spanish', ru: 'Russian', pt: 'Portuguese', fr: 'French', de: 'German', ar: 'Arabic', bn: 'Bengali', hi: 'Hindi', id: 'Indonesian', unknown: 'Not set' }
  const top = hub.lang.slice(0, 6)
  const rest = hub.lang.slice(6).reduce((a, l) => a + Number(l.n), 0)
  return (
    <section className={s.section} aria-labelledby="hub-found">
      <h2 id="hub-found" className={s.h2}>
        New players since launch: language and how they found a game
      </h2>
      <div className={s.cards}>
        <section className={s.card}>
          <h3 className={s.cardTitle}>App language (profile setting)</h3>
          <dl className={s.facts}>
            {top.map((l) => [
              <dt key={`${l.lang}-t`}>{LANG[l.lang] ?? l.lang}</dt>,
              <dd key={`${l.lang}-d`}>
                {fmt(l.n)} <span className={s.small}>{pct(Number(l.n), total)}</span>
              </dd>,
            ])}
            {rest ? (
              <>
                <dt>Other</dt>
                <dd>
                  {fmt(rest)} <span className={s.small}>{pct(rest, total)}</span>
                </dd>
              </>
            ) : null}
          </dl>
        </section>
        <section className={s.card}>
          <h3 className={s.cardTitle}>How they found a game or saved</h3>
          <dl className={s.facts}>
            <dt>Joined a room by typing a code</dt>
            <dd>{fmt(j.code_join)}</dd>
            <dt>Joined a room from the list</dt>
            <dd>{fmt(j.list_join)}</dd>
            <dt>Opened Make a room</dt>
            <dd>{fmt(j.made_room)}</dd>
            <dt>Shared an invite link</dt>
            <dd>{fmt(j.shared_invite)}</dd>
            <dt>Got an in-app invite from a friend</dt>
            <dd>{fmt(j.got_friend_invite)}</dd>
            <dt>Saved with Apple · Google · any way</dt>
            <dd>
              {fmt(j.saved_apple)} · {fmt(j.saved_google)} · {fmt(j.saved_any)}
            </dd>
          </dl>
        </section>
      </div>
      <p className={s.small}>Players, each counted once. {FIXED} We don’t store country; App Store and Play search, ads and referrals live in the store consoles.</p>
    </section>
  )
}

/** How much of "played / games" rests on a few people (8+ games in one day). */
export const HubHeavy = ({ hub }: { hub: OwnerHub }) => {
  const hv = hub.heavy.filter((r) => Number(r.heavy_players) > 0)
  if (!hv.length) return null
  return (
    <p className={s.small}>
      Heavy players (8+ games in one day) are included in the numbers above:{' '}
      {hv.map((r) => `${dayLabel(r.day)}: ${fmt(r.heavy_players)} players in ${fmt(r.heavy_games)} of ${fmt(r.all_games)} games`).join('; ')}.
    </p>
  )
}

/** Returning players: its own section. */
export const HubReturning = ({ hub }: { hub: OwnerHub }) => {
  const R = hub.ret
  const today = R.today
  const tday = R.daily.find((d) => d.day === today) ?? R.daily[R.daily.length - 1]
  const yesterday = shiftDay(today, -1)
  const launch = R.cohorts.filter((c) => c.day >= '2026-12-08' && shiftDay(c.day, 1) < today)
  const lNew = launch.reduce((a, c) => a + c.new, 0)
  const lD1 = launch.reduce((a, c) => a + c.d1, 0)
  const yd = R.cohorts.find((c) => c.day >= '2026-12-08' && c.day === yesterday)
  const d7 = R.cohorts.filter((c) => c.day >= '2026-12-08' && shiftDay(c.day, 7) < today)
  const d7New = d7.reduce((a, c) => a + c.new, 0)
  const d7Back = d7.reduce((a, c) => a + c.d7, 0)
  const B = hub.back
  const dk = (c: (typeof R.cohorts)[number], k: 1 | 3 | 7) => {
    const due = shiftDay(c.day, k)
    if (!c.new) return <span>–</span>
    if (due > today) return <span>{short(due)}</span>
    const v = c[`d${k}` as 'd1' | 'd3' | 'd7']
    return (
      <>
        <b>{fmt(v)}</b>
        <span>
          {pct(v, c.new)}
          {due === today ? ', so far' : ''}
        </span>
      </>
    )
  }
  return (
    <>
      <p className={s.tldr}>
        <strong>Today so far: {fmt(tday.ret)} returning players</strong> (active today, account made on an earlier day) of {fmt(tday.active)} active:{' '}
        {fmt(tday.ret_launch)} joined since launch, {fmt(tday.ret_older)} older accounts. Next-day return (D1), accounts made since launch: {of(lD1, lNew)}
        {yd && yd.new ? `; yesterday’s ${fmt(yd.new)} new: ${fmt(yd.d1)} back today so far` : ''}. Day 7 (D7):{' '}
        {d7.length ? of(d7Back, d7New) : 'the first full reading for launch day comes on Wed Dec 16'}.
      </p>

      <section className={s.section} aria-labelledby="ret-daily">
        <h2 id="ret-daily" className={s.h2}>
          Every day: new and returning
        </h2>
        <div className={s.tableScroll} tabIndex={0} role="region" aria-label="New and returning players per day">
          <table className={`${s.table} ${s.ecoTable}`}>
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Active</th>
                <th scope="col">New</th>
                <th scope="col">
                  Returning
                  <span>account made before</span>
                </th>
                <th scope="col">
                  since launch · older
                  <span>when the account was made</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {[...R.daily].reverse().map((d) => (
                <tr key={d.day}>
                  <th scope="row">
                    {dayLabel(d.day)}
                    {d.day === today ? <span>today, so far</span> : null}
                  </th>
                  <td>
                    <b>{fmt(d.active)}</b>
                  </td>
                  <td>
                    <b>{fmt(d.new_active)}</b>
                  </td>
                  <td>
                    <b>{fmt(d.ret)}</b>
                    <span>{pct(d.ret, d.active)}</span>
                  </td>
                  <td>
                    <b>
                      {fmt(d.ret_launch)} · {fmt(d.ret_older)}
                    </b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.small}>
          Active = used the app that day (any screen) or sat in a game. {fmt(R.multi_day14)} of the {fmt(R.active14)} players active in these 14 days came on 2
          or more days.
        </p>
      </section>

      <section className={s.section} aria-labelledby="ret-coh">
        <h2 id="ret-coh" className={s.h2}>
          Do new players come back? (by sign-up day)
        </h2>
        <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Day 1, 3 and 7 return per sign-up day">
          <table className={`${s.table} ${s.ecoTable}`}>
            <thead>
              <tr>
                <th scope="col">Sign-up day</th>
                <th scope="col">New</th>
                <th scope="col">Day 1</th>
                <th scope="col">Day 3</th>
                <th scope="col">Day 7</th>
                <th scope="col">Any later day</th>
              </tr>
            </thead>
            <tbody>
              {[...R.cohorts].reverse().map((c) => (
                <tr key={c.day}>
                  <th scope="row">{dayLabel(c.day)}</th>
                  <td>
                    <b>{fmt(c.new)}</b>
                  </td>
                  <td>{dk(c, 1)}</td>
                  <td>{dk(c, 3)}</td>
                  <td>{dk(c, 7)}</td>
                  <td>
                    {c.new && c.day < today ? (
                      <>
                        <b>{fmt(c.later)}</b>
                        <span>
                          {pct(c.later, c.new)}
                          {c.later2 ? `, ${fmt(c.later2)} on 2+ days` : ''}
                        </span>
                      </>
                    ) : (
                      <span>–</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.small}>Day 1 / 3 / 7 = that day’s new accounts that used the app again exactly 1, 3 or 7 days later. A date in a cell = that day has not come yet.</p>
      </section>

      <section className={s.section} aria-labelledby="ret-week">
        <h2 id="ret-week" className={s.h2}>
          This week vs the week before
        </h2>
        <div className={s.tableScroll} tabIndex={0} role="region" aria-label="This week vs the week before">
          <table className={`${s.table} ${s.ecoTable}`}>
            <thead>
              <tr>
                <th scope="col"> </th>
                {R.weeks.map((w) => (
                  <th scope="col" key={w.lo}>
                    {short(w.lo)} – {short(w.hi)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(
                [
                  ['Active players', (w) => fmt(w.active)],
                  ['new (account made that week)', (w) => fmt(w.new_active)],
                  ['returning (account made before)', (w) => `${fmt(w.ret)} (${pct(w.ret, w.active)})`],
                  ['Used the app on 2+ days that week', (w) => `${fmt(w.multi)} (${pct(w.multi, w.active)})`],
                  ['Also active the week before', (w) => fmt(w.from_prev)],
                  ['New accounts made', (w) => fmt(w.signups)],
                ] as [string, (w: HubWeek) => string][]
              ).map(([label, f]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {R.weeks.map((w) => (
                    <td key={w.lo}>
                      <b>{f(w)}</b>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} aria-labelledby="ret-games">
        <h2 id="ret-games" className={s.h2}>
          Returning players: games
        </h2>
        <dl className={`${s.facts} ${s.card}`}>
          <dt>Played again on a later day (first game ever {short(shiftDay(B.today, -7))} – {short(shiftDay(B.today, -1))})</dt>
          <dd>{of(B.wk_later, B.wk_new)}</dd>
          <dt>Played again the very next day, D1 (first game ever {short(shiftDay(B.today, -7))} – {short(shiftDay(B.today, -2))})</dt>
          <dd>{of(B.d1_back, B.d1_new)}</dd>
        </dl>
        <p className={s.small}>Counts games only (a table the player showed up at). First game ever = the player’s first game in our data. Game Night returns are on the Events tab.</p>
      </section>
      <p className={s.small}>Real players only, last 14 days, New York days; the range and the test switch above do not change this tab.</p>
    </>
  )
}
type HubWeek = OwnerHub['ret']['weeks'][number]

/** Opening Night and Game Nights: its own section. */
export const HubEvents = ({ hub }: { hub: OwnerHub }) => {
  const nights = hub.onight
  const backBy = new Map(hub.back.nights.map((x) => [x.day, x]))
  const dayOf: Record<string, string> = { NTCWNP: '2026-12-11', GQLBRX: '2026-12-12' }
  const row = (label: string, f: (r: (typeof nights)[number]) => string, strong = false) => (
    <tr key={label}>
      <th scope="row">{label}</th>
      {nights.map((r) => (
        <td key={r.link_id}>{strong ? <b>{f(r)}</b> : f(r)}</td>
      ))}
    </tr>
  )
  const top = (i: number) => (r: (typeof nights)[number]) => {
    const t = (r.top3 ?? []).find((x) => Number(x.rank) === i)
    return t ? `${fmt(t.wins)} wins of ${fmt(t.games)}` : 'nobody'
  }
  return (
    <section className={s.section} aria-labelledby="ev-on">
      <h2 id="ev-on" className={s.h2}>
        Opening Night
      </h2>
      <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Opening Night">
        <table className={`${s.table} ${s.ecoTable}`}>
          <thead>
            <tr>
              <th scope="col"> </th>
              {nights.map((r) => (
                <th scope="col" key={r.link_id}>
                  {NIGHTS[r.link_id] ?? r.link_id}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {row('Real players who joined', (r) => fmt(r.joined), true)}
            {row('Tables formed', (r) => fmt(r.tables), true)}
            {row('Games finished', (r) => `${fmt(r.finished)}${r.running ? ` (+${fmt(r.running)} running)` : ''}`)}
            {row('Share of tables that finished', (r) => of(r.finished, r.tables))}
            {row('Abandoned tables', (r) => fmt(r.abandoned))}
            {row('Remind Me taps (still on)', (r) => `${fmt(r.reminds)} (${fmt(r.still_on)})`)}
            {row('New sign-ups (start to 2 h after)', (r) => fmt(r.signups), true)}
            {row('Came back Friday to Saturday', (r) => (r.link_id === 'GQLBRX' ? fmt(r.back) : '–'), true)}
            {row('Players back the next day (any other game)', (r) => {
              const b = backBy.get(dayOf[r.link_id])
              return b ? of(b.back, b.played) : '–'
            })}
            {row('1st place', top(1))}
            {row('2nd place', top(2))}
            {row('3rd place', top(3))}
          </tbody>
        </table>
      </div>
      <p className={s.small}>
        Real players only. Joined = pressed Play Now for that night or sat at one of its tables; tables formed = with at least one real player; abandoned =
        cancelled before a result. Back the next day = played any other game after the night ended, by 11:59 PM the next day. Future Game Nights get a column
        here once they are added to the list.
      </p>
    </section>
  )
}

/** The Hub's growth number: groups of 3+ who finish a game (a different count from the friend groups below). */
export const HubGroups = ({ hub }: { hub: OwnerHub }) => {
  const G = hub.groups
  const left = Math.max(0, Math.round((Date.parse(`${hub.group_by}T12:00:00Z`) - Date.parse(`${G.today}T12:00:00Z`)) / 86_400_000))
  const wk = `${short(shiftDay(G.today, -6))} – ${short(G.today)}`
  return (
    <section className={s.section} aria-labelledby="hub-groups">
      <h2 id="hub-groups" className={s.h2}>
        The growth target: groups that finish games
      </h2>
      <div className={s.tiles}>
        <div className={s.tile}>
          <span className={s.tileLabel}>Target</span>
          <b className={s.tileNum}>
            {fmt(G.target_new)} of {fmt(hub.group_target)}
          </b>
          <span className={s.small}>
            new groups since {dayLabel(hub.group_t0)}, by {dayLabel(hub.group_by)} ({left} days left)
          </span>
        </div>
        <div className={s.tile}>
          <span className={s.tileLabel}>New this week</span>
          <b className={s.tileNum}>{fmt(G.wk_new)}</b>
          <span className={s.small}>{wk}</span>
        </div>
        <div className={s.tile}>
          <span className={s.tileLabel}>Came back</span>
          <b className={s.tileNum}>{pct(G.wk_back, G.wk_new)}</b>
          <span className={s.small}>
            {fmt(G.wk_back)} of this week’s {fmt(G.wk_new)}
          </span>
        </div>
        <div className={s.tile}>
          <span className={s.tileLabel}>All time came back</span>
          <b className={s.tileNum}>{pct(G.all_back, G.all_new)}</b>
          <span className={s.small}>
            {fmt(G.all_back)} of {fmt(G.all_new)}
          </span>
        </div>
      </div>
      <p className={s.small}>
        Finished games this week ({wk}): {fmt(G.wk_private)} private room / {fmt(G.wk_online)} Play Online / {fmt(G.wk_gn)} Game Night;{' '}
        {fmt(G.wk_group_games)} group games (private room, 3+ real players). Group = 3 or more real players who finished a private-room game together; two
        games that share 3+ of the same players are the same group. This is the Owner Hub’s count; the friend groups below are counted another way (everyone linked by the same
        private room that day, 2 or more), so the two are close but not equal.
      </p>
    </section>
  )
}
