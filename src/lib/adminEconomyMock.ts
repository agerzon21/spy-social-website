/**
 * Made-up numbers for /admin?mock#economy (dev server only: lib/adminEconomy loads this file only when
 * import.meta.env.DEV, so a production build leaves it out). Shaped exactly like public.owner_stats_economy's answer.
 * Not real data. ?mock=noeco (and the older mocks) answer like a server without the function.
 */
import { shiftDay } from './adminStats'
import type { EcoDay, EcoSet, OwnerEconomy } from './adminEconomy'

const TODAY = '2026-12-09'
const HISTORY_FROM = '2026-10-24'
const LAUNCH = '2026-12-04'

function set(days: number, from: string, test: boolean): EcoSet {
  const by_day: Record<string, EcoDay> = {}
  const play: Record<string, number> = {}
  const kinds: EcoSet['kinds'] = {
    welcome: { given: 0, given_opened: 0, opened: 0, waiting: test ? 1 : 85 },
    thanks: { given: 0, given_opened: 0, opened: 0, waiting: test ? 60 : 2184 },
    daily: { given: 0, given_opened: 0, opened: 0, waiting: test ? 20 : 2 },
    streak: { given: 0, given_opened: 0, opened: 0, waiting: 0 },
  }
  let openedTotal = 0
  for (let i = 0; i < days; i++) {
    const day = shiftDay(TODAY, -i)
    if (day < from) break
    const k = (i * 37 + 11) % 17
    if (day >= '2026-10-24') play[day] = test ? 30 + (k % 5) * 10 : 5 + (k % 4) * 10
    if (day < LAUNCH) continue
    const welcome = test ? k % 2 : i === 0 ? 7 : 12 + (k % 9) * 4
    const thanks = day === LAUNCH ? (test ? 150 : 2250) : 0
    const daily = test ? 3 + (k % 3) : k % 5 === 0 ? 1 : 0
    const streak = !test && i === 2 ? 1 : 0
    const welcomeOpened = Math.round(welcome * 0.45)
    const thanksOpened = test ? 9 : i === 0 ? 52 : k % 3
    const dailyOpened = test ? 1 : daily
    kinds.welcome.given += welcome
    kinds.welcome.given_opened += welcomeOpened
    kinds.welcome.opened += welcomeOpened
    kinds.thanks.given += thanks
    kinds.thanks.given_opened += thanksOpened
    kinds.thanks.opened += thanksOpened
    kinds.daily.given += daily
    kinds.daily.given_opened += Math.min(daily, dailyOpened)
    kinds.daily.opened += dailyOpened
    kinds.streak.given += streak
    openedTotal += welcomeOpened + thanksOpened + dailyOpened
    by_day[day] = {
      given_gift: welcome + thanks,
      given_earned: daily + streak,
      opened_gift: welcomeOpened + thanksOpened,
      opened_earned: dailyOpened,
      openers: Math.max(1, Math.round(welcomeOpened * 0.9) + (thanksOpened ? 1 : 0)),
    }
  }
  const share = (f: number) => Math.round(openedTotal * f)
  const legendary = openedTotal > 40 && !test ? 1 : 0
  const rarity = { common: share(0.58), uncommon: share(0.14), rare: share(0.17), epic: share(0.07), mythic: share(0.03), legendary }
  return {
    kinds,
    by_day,
    rarity: { by: rarity, unique: openedTotal > 20 && !test ? 1 : 0, duplicates: share(0.03) },
    people: { given: test ? 9 : kinds.welcome.given, opened: test ? 4 : share(0.5), waiting: test ? 11 : 126 },
    intel: {
      kinds: test
        ? { daily: { n: 40, sum: 690 }, game: { n: 22, sum: 110 }, market_fee: { n: 2, sum: -1 }, market_proceeds: { n: 2, sum: 40 } }
        : { daily: { n: 3, sum: 75 }, game: { n: 4, sum: 20 } },
      play_by_day: play,
      now: test ? { balance: 1209, locked: 0, holders: 20 } : { balance: 95, locked: 0, holders: 4 },
    },
    gn: test ? { balance: 0, holders: 0 } : { balance: 11500, holders: 20 },
    market: test
      ? { trades_started: 0, trades_done: 0, orders: 15, fills: 2, sales: 0, listings: 0, moved: 0, trade_ups: 0 }
      : { trades_started: 0, trades_done: 0, orders: 0, fills: 0, sales: 0, listings: 0, moved: 0, trade_ups: 0 },
    members: test
      ? { members: 12, gift_pass: 4, gift_lifetime: 8, paid_pass: 0, paid_lifetime: 0, bought: 0, refunded: 0, usd: 0 }
      : { members: 48, gift_pass: 45, gift_lifetime: 3, paid_pass: 0, paid_lifetime: 0, bought: 0, refunded: 0, usd: 0 },
  }
}

const add = <T,>(a: T, b: T): T => {
  if (typeof a === 'number') return ((a as number) + ((b as number) ?? 0)) as T
  if (a && typeof a === 'object') {
    const out: Record<string, unknown> = { ...(b as Record<string, unknown>) }
    for (const [k, v] of Object.entries(a as Record<string, unknown>)) out[k] = add(v, (b as Record<string, unknown> | null)?.[k])
    return out as T
  }
  return a
}

export function mockEconomy(asked: number): OwnerEconomy {
  const history = Math.round((Date.parse(`${TODAY}T12:00:00Z`) - Date.parse(`${HISTORY_FROM}T12:00:00Z`)) / 86_400_000) + 1
  const days = Math.min(Math.max(asked, 2), Math.max(60, history))
  const from = shiftDay(TODAY, -(days - 1))
  const real = set(days, from, false)
  const test = set(days, from, true)
  return { version: 'admin-hub-1214', generated_at: `${TODAY}T20:00:00Z`, tz: 'America/New_York', days, today: TODAY, from, history_from: HISTORY_FROM, real, all: add(real, test), ms: 34 }
}
