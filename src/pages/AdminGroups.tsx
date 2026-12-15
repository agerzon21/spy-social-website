/**
 * Friend groups on /admin (ADMIN-GROUPS-1213): one plain sentence, the games chart drawn with new and returning groups, and
 * a row per day. `test` is set only while test accounts are included. Counts only.
 */
import { useState, type ReactNode } from 'react'
import AdminGamesChart, { type ChartWords } from './AdminGamesChart'
import { GAMES_FROM, chartDays, dayLabel, groupRows, groupTotals, longDay, pct, shiftDay, type GroupsRow, type StatsSet } from '../lib/adminStats'
import s from './Admin.module.css'

const FIRST_ROWS = 14
const fmt = (n: number) => n.toLocaleString('en-US')
const avg = (players: number, groups: number) => (groups > 0 ? (players / groups).toFixed(1) : '–')
const groupsWord = (n: number) => (n === 1 ? 'group' : 'groups')

const WORDS: ChartWords = {
  title: 'Friend groups that played',
  one: 'group',
  many: 'groups',
  a: 'New',
  b: 'Returning',
  aText: 'new',
  bText: 'returning',
  note: 'A group that plays on three days counts on each of them.',
}

const toChart = (rows: GroupsRow[]) =>
  rows.map((r) => ({ day: r.day, games_private: r.groups_new, games_online: r.groups_played - r.groups_new, games_room_unknown: 0 }))

type Props = { cur: StatsSet; real: StatsSet; test: StatsSet | null; today: string; live: boolean; days: number }

const AdminGroups = ({ cur, real, test, today, live, days }: Props) => {
  const [limit, setLimit] = useState(FIRST_ROWS)
  const yesterday = shiftDay(today, -1)
  const until = live ? today : yesterday
  const all = groupRows(cur, until)
  const realBy = new Map(groupRows(real, until).map((r) => [r.day, r]))
  const testBy = new Map((test ? groupRows(test, until) : []).map((r) => [r.day, r]))
  const t = groupTotals(all, today)
  const y = all.find((r) => r.day === yesterday)
  const rows = all.slice(0, limit)
  const left = all.length - rows.length
  const since = all.length < (live ? days : days - 1) ? `since ${longDay(GAMES_FROM)}` : `in these ${fmt(days)} days`

  /** The real + test split under a number. */
  const split = (day: string, n: (r: GroupsRow) => ReactNode, sep = '+') => {
    const re = realBy.get(day)
    const te = testBy.get(day)
    return re && te ? (
      <span className={s.split}>
        real {n(re)} {sep} <span className={s.testPart}>test {n(te)}</span>
      </span>
    ) : null
  }

  return (
    <>
      <p className={s.callout}>
        <strong>
          {fmt(y?.groups_new ?? 0)} new friend {groupsWord(y?.groups_new ?? 0)} yesterday.
        </strong>{' '}
        {t.started > 0 ? (
          <>
            {fmt(t.returned)} of the {fmt(t.started)} {groupsWord(t.started)} that started {since} {t.returned === 1 ? 'has' : 'have'} come back on a later day (
            {pct(t.returned, t.started)}).
          </>
        ) : (
          <>No group started {since}, today aside.</>
        )}
        {y && y.hosts > 0 ? (
          <>
            {' '}
            Yesterday {fmt(y.hosts_new_person)} of {fmt(y.hosts)} {y.hosts === 1 ? 'host' : 'hosts'} brought at least one new person.
          </>
        ) : null}
        {t.played > 0 ? <> A group is {avg(t.players, t.played)} players on average.</> : null}
      </p>
      <AdminGamesChart
        days={chartDays(toChart(all), test ? new Map([...testBy].map(([d, r]) => [d, r.groups_played])) : null, GAMES_FROM)}
        today={today}
        asked={live ? days : days - 1}
        words={WORDS}
      />
      <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Friend groups per day">
        <table className={`${s.table} ${s.groupsTable}`}>
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">
                New
                <span>groups</span>
              </th>
              <th scope="col">
                Came back
                <span>since that day</span>
              </th>
              <th scope="col">
                Played
                <span>new + returning</span>
              </th>
              <th scope="col">
                Players
                <span>per group</span>
              </th>
              <th scope="col">
                Hosts
                <span>brought a new person</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.day}>
                <th scope="row">
                  {dayLabel(r.day)}
                  {r.day.slice(0, 4) !== today.slice(0, 4) ? <span>{r.day.slice(0, 4)}</span> : null}
                  {r.day === today ? <span>today, so far</span> : null}
                </th>
                <td>
                  <b>{fmt(r.groups_new)}</b>
                  {split(r.day, (x) => fmt(x.groups_new))}
                </td>
                <td>
                  {r.day < today && r.groups_new > 0 ? (
                    <>
                      <b>{fmt(r.groups_returned)}</b>
                      <span>of {fmt(r.groups_new)}</span>
                      {split(r.day, (x) => fmt(x.groups_returned))}
                    </>
                  ) : (
                    <span>–</span>
                  )}
                </td>
                <td>
                  <b>{fmt(r.groups_played)}</b>
                  {r.groups_played > 0 ? (
                    <span>
                      {fmt(r.groups_new)} + {fmt(r.groups_played - r.groups_new)}
                    </span>
                  ) : null}
                  {split(r.day, (x) => fmt(x.groups_played))}
                </td>
                <td>
                  {r.groups_played > 0 ? (
                    <>
                      <b>{avg(r.groups_players, r.groups_played)}</b>
                      <span>{fmt(r.groups_players)} people</span>
                      {split(r.day, (x) => avg(x.groups_players, x.groups_played), '·')}
                    </>
                  ) : (
                    <span>–</span>
                  )}
                </td>
                <td>
                  {r.hosts > 0 ? (
                    <>
                      <b>{fmt(r.hosts_new_person)}</b>
                      <span>of {fmt(r.hosts)}</span>
                      {split(r.day, (x) => fmt(x.hosts_new_person))}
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
      {left > 0 ? (
        <div className={s.more}>
          <button type="button" className={s.textBtn} onClick={() => setLimit(all.length)}>
            Show all {fmt(all.length)} days
          </button>
        </div>
      ) : null}
      <p className={s.small}>
        A friend group = the people who played in the same private room that day, 2 or more. New = no two of them had played together before. Came back =
        two or more of them played together again on a later day; this number can still grow for every day, and recent days have had less time. New person
        = someone whose first game ever was in that host’s room.
        {live ? '' : ' There are now too many games to count groups while the page loads, so these are last night’s numbers: today is not in yet, and “came back” stops growing 14 days after the day.'}
      </p>
    </>
  )
}

export default AdminGroups
