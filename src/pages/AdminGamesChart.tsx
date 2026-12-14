/**
 * Games per day on /admin (ADMIN-GAMES-1213): stacked bars, private rooms and Play Online, in plain SVG. Pointing at,
 * tapping or arrow-keying to a bar puts its numbers in the line above the bars; the same numbers are in the daily table
 * under it. Up to 100 days it is one bar a day, past that one bar a week (Monday to Sunday).
 * ADMIN-GROUPS-1213 draws friend groups with it too: `words` = what the two colours are called. ADMIN-HUB-1214: Intercepts
 * given (`onRecord` = what the days on record are called).
 */
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { dayLabel, shortDay, type GamesDay } from '../lib/adminStats'
import s from './Admin.module.css'

type Bar = GamesDay & { to: string; total: number }

export type ChartWords = { title: string; one: string; many: string; a: string; b: string; aText: string; bText: string; note: string; onRecord?: string }
const GAMES: ChartWords = {
  title: 'Games',
  one: 'game',
  many: 'games',
  a: 'Private',
  b: 'Online',
  aText: 'private',
  bText: 'Play Online',
  note: '“Private” = private rooms, “Online” = Play Online.',
}

const fmt = (n: number) => n.toLocaleString('en-US')
const DAILY_MAX = 100
const H = 190
const TOP = 20
const BOTTOM = 24
const LEFT = 34

function toBars(days: GamesDay[]): Bar[] {
  const bars: Bar[] = []
  const weekly = days.length > DAILY_MAX
  for (const d of days) {
    const last = bars[bars.length - 1]
    const monday = new Date(`${d.day}T12:00:00Z`).getUTCDay() === 1
    if (weekly && last && !monday) {
      last.to = d.day
      last.priv += d.priv
      last.online += d.online
      last.other += d.other
      last.total += d.priv + d.online + d.other
      last.test = d.test == null ? null : (last.test ?? 0) + d.test
    } else {
      bars.push({ ...d, to: d.day, total: d.priv + d.online + d.other })
    }
  }
  return bars
}

/** A round top for the axis, divisible by two so the middle line is a whole number. */
function niceMax(n: number): number {
  if (n <= 4) return 4
  const p = 10 ** Math.floor(Math.log10(n))
  return [1, 1.2, 1.6, 2, 3, 4, 5, 6, 8, 10].map((m) => Math.round(m * p)).find((m) => m >= n && m % 2 === 0) ?? 10 * p
}

/** A column with a round top (the last segment) or a flat one. */
const column = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x} ${y + h}V${y + r}q0 ${-r} ${r} ${-r}H${x + w - r}q${r} 0 ${r} ${r}V${y + h}Z`

/** `asked` = the days in the chosen range (games are on record from GAMES_FROM, so the chart can hold fewer). */
const AdminGamesChart = ({ days, today, asked, words: w = GAMES }: { days: GamesDay[]; today: string; asked: number; words?: ChartWords }) => {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [pick, setPick] = useState<number | null>(null)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(el.clientWidth))
    ro.observe(el)
    setWidth(el.clientWidth)
    return () => ro.disconnect()
  }, [])
  // Other days on screen: the picked bar no longer means the same day.
  const first = days[0]?.day
  useEffect(() => setPick(null), [days.length, first])

  const bars = toBars(days)
  const n = bars.length
  if (n === 0) return null
  const weekly = days.length > DAILY_MAX
  const sum = bars.reduce((t, b) => ({ priv: t.priv + b.priv, online: t.online + b.online, other: t.other + b.other, total: t.total + b.total }), {
    priv: 0,
    online: 0,
    other: 0,
    total: 0,
  })
  const best = bars.reduce((a, b) => (b.total > a.total ? b : a), bars[0])
  const max = niceMax(best.total)
  const plotW = Math.max(0, width - LEFT)
  const plotH = H - TOP - BOTTOM
  const slot = plotW / n
  const barW = Math.max(1.5, Math.min(24, slot - Math.min(6, Math.max(1, slot * 0.28))))
  const y = (v: number) => TOP + plotH - (plotH * v) / max
  const base = TOP + plotH
  const labelAll = slot >= 28
  const every = Math.max(1, Math.ceil(58 / Math.max(slot, 0.1)))

  const name = (b: Bar) => {
    if (weekly) return `${shortDay(b.day)} – ${shortDay(b.to)}${b.to === today ? ', so far' : ''}`
    return `${dayLabel(b.day)}${b.day === today ? ', so far' : ''}`
  }
  const i = pick == null || pick >= n ? null : pick
  const shown = i == null ? null : bars[i]
  const line = shown ?? { ...sum, test: days[0].test == null ? null : bars.reduce((t, b) => t + (b.test ?? 0), 0) }
  const title = shown ? name(shown) : days.length < asked ? `All ${fmt(days.length)} ${w.onRecord ?? 'days with games on record'}` : `All ${fmt(days.length)} days`
  const words = (b: Omit<Bar, 'day' | 'to' | 'test'>) =>
    `${fmt(b.total)} ${b.total === 1 ? w.one : w.many} (${fmt(b.priv)} ${w.aText}, ${fmt(b.online)} ${w.bText}${b.other ? `, ${fmt(b.other)} other` : ''})`

  const aim = (e: PointerEvent<HTMLDivElement>) => {
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left - LEFT
    if (slot > 0) setPick(Math.max(0, Math.min(n - 1, Math.floor(x / slot))))
  }
  const key = (e: KeyboardEvent) => {
    const at = i ?? n
    const to = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: n - 1 }[e.key]
    if (e.key === 'Escape') setPick(null)
    if (to == null) return
    e.preventDefault()
    setPick(Math.max(0, Math.min(n - 1, to)))
  }

  return (
    <figure className={s.chart}>
      <figcaption className={s.chartTitle}>{w.title} per {weekly ? 'week' : 'day'}</figcaption>
      <div className={s.readout}>
        <span className={s.readDay}>{title}</span>
        <span>
          <b>{fmt(line.total)}</b> {line.total === 1 ? w.one : w.many}
        </span>
        <span className={s.key}>
          <i className={s.keyPrivate} aria-hidden="true" />
          <b>{fmt(line.priv)}</b> {w.a}
        </span>
        <span className={s.key}>
          <i className={s.keyOnline} aria-hidden="true" />
          <b>{fmt(line.online)}</b> {w.b}
        </span>
        {sum.other ? (
          <span className={s.key}>
            <i className={s.keyOther} aria-hidden="true" />
            <b>{fmt(line.other)}</b> Other
          </span>
        ) : null}
        {line.test != null ? (
          <span className={s.split}>
            real {fmt(line.total - line.test)} + <span className={s.testPart}>test {fmt(line.test)}</span>
          </span>
        ) : null}
      </div>
      <div
        ref={box}
        className={s.plot}
        role="slider"
        tabIndex={0}
        aria-label={`${w.title} per ${weekly ? 'week' : 'day'}, ${w.aText} and ${w.bText}. Left and right arrows move between bars; the table below has every day.`}
        aria-valuemin={1}
        aria-valuemax={n}
        aria-valuenow={(i ?? n - 1) + 1}
        aria-valuetext={`${title}: ${words(line)}`}
        onPointerMove={aim}
        onPointerDown={aim}
        onPointerLeave={(e) => (e.pointerType === 'mouse' ? setPick(null) : undefined)}
        onKeyDown={key}
      >
        {width > 0 ? (
          <svg width={width} height={H} aria-hidden="true" focusable="false">
            {[0, max / 2, max].map((v) => (
              <g key={v}>
                <line className={v === 0 ? s.axis : s.grid} x1={LEFT} x2={width} y1={y(v)} y2={y(v)} />
                <text className={s.tick} x={LEFT - 6} y={y(v) + 4} textAnchor="end">
                  {fmt(v)}
                </text>
              </g>
            ))}
            {bars.map((b, j) => {
              const x = LEFT + j * slot + (slot - barW) / 2
              const parts = [
                { v: b.priv, c: s.fillPrivate },
                { v: b.online, c: s.fillOnline },
                { v: b.other, c: s.fillOther },
              ].filter((p) => p.v > 0)
              let at = base
              return (
                <g key={b.day} className={i === j ? s.barOn : i == null ? undefined : s.barOff}>
                  {parts.map((p, k) => {
                    const top = k === parts.length - 1
                    // One game next to a hundred still shows: never thinner than 3 px. A 2 px gap parts the colours.
                    const h = Math.max(3, (plotH * p.v) / max - (k > 0 ? 2 : 0))
                    const yy = at - h
                    at = yy - 2
                    return <path key={p.c} className={p.c} d={column(x, yy, barW, h, top ? Math.min(4, barW / 2, h) : 0)} />
                  })}
                  {labelAll || (b === best && i == null && b.total > 0) ? (
                    <text
                      className={s.total}
                      x={Math.max(LEFT + 12, Math.min(width - 12, x + barW / 2))}
                      y={(parts.length ? at + 2 : base) - 6}
                      textAnchor="middle"
                    >
                      {fmt(b.total)}
                    </text>
                  ) : null}
                  {(n - 1 - j) % every === 0 && (j === n - 1 || LEFT + (j + 0.5) * slot > LEFT + 16) ? (
                    <text
                      className={s.tick}
                      x={j === n - 1 ? Math.min(width, LEFT + (j + 0.5) * slot + 20) : LEFT + (j + 0.5) * slot}
                      y={H - 6}
                      textAnchor={j === n - 1 ? 'end' : 'middle'}
                    >
                      {shortDay(b.day)}
                    </text>
                  ) : null}
                </g>
              )
            })}
          </svg>
        ) : null}
      </div>
      <p className={s.small}>
        {dayLabel(days[0].day)} to {dayLabel(days[n === days.length ? n - 1 : days.length - 1].day)}: {words(sum)}. Busiest{' '}
        {weekly ? 'week' : 'day'}: {name(best)}, {fmt(best.total)}. {w.note}
        {weekly ? ' Each bar is one week, Monday to Sunday.' : ''}
      </p>
    </figure>
  )
}

export default AdminGamesChart
