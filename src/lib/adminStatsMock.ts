/**
 * Made-up numbers for /admin?mock (dev server only: lib/adminStats loads this file only when import.meta.env.DEV, so
 * a production build leaves it out). Shaped exactly like public.owner_stats' answer. Not real data.
 * ?mock=old answers like a server older than ADMIN-GAMES-1213: 60 days at most, no games by room.
 * ?mock=nogroups answers like ADMIN-GAMES-1213: games by room, no friend groups. ?mock=capped: friend groups as of last night.
 * ?mock=later is the page in June 2027: enough days of games for the chart to go by week.
 */
import { GAMES_FROM, shiftDay, type ActivityDay, type GroupsDay, type NewDay, type OwnerStats, type StatsSet } from './adminStats'

export function mockStats(asked: number, kind: string | null = null): OwnerStats {
  const old = kind === 'old'
  const stats = build(asked, kind === 'later' ? '2027-06-09' : '2026-12-09', old ? 60 : kind === 'later' ? 772 : 590)
  if (kind === 'nogroups' || kind === 'capped') {
    const cut = (s: StatsSet): StatsSet => {
      const past = { ...s.groups_by_day }
      delete past[stats.today]
      return { ...s, groups_by_day: kind === 'capped' ? past : undefined }
    }
    return { ...stats, groups_live: kind === 'capped' ? false : undefined, real: cut(stats.real!), all: cut(stats.all!), test: cut(stats.test!) }
  }
  if (!old) return stats
  const strip = (s: StatsSet): StatsSet => ({
    ...s,
    groups_by_day: undefined,
    activity_by_day: s.activity_by_day.map((a) => ({ ...a, games_private: undefined, games_online: undefined, games_room_unknown: undefined })),
  })
  return { ...stats, ...strip(stats), history_from: undefined, live_from: undefined, version: 'admin-real-1210', real: strip(stats.real!), all: strip(stats.all!), test: strip(stats.test!) }
}

function build(asked: number, today: string, history: number): OwnerStats {
  const days = Math.min(asked, history)
  const newByDay: Record<string, NewDay> = {}
  const activity: ActivityDay[] = []
  const groups: Record<string, GroupsDay> = {}
  for (let i = 0; i < days; i++) {
    const day = shiftDay(today, -i)
    const k = (i * 37 + 11) % 17
    const fresh = i === 0 ? 2 : Math.max(0, 9 - Math.floor(i / 2) + (k % 3) - 1)
    const back = k % 4 === 0 ? 0 : Math.min(2, 1 + (k % 2))
    if (day >= GAMES_FROM && fresh + back > 0) {
      groups[day] = {
        groups_played: fresh + back,
        groups_new: fresh,
        groups_returned: i === 0 ? 0 : Math.round(fresh * (i < 3 ? 0.12 : 0.28)),
        groups_players: (fresh + back) * 4 + (k % 5),
        hosts: fresh + back + (k % 2),
        hosts_new_person: fresh,
      }
    }
    const total = i === 0 ? 23 : 18 + k * 3
    const saved = Math.round(total * (0.18 + (k % 5) / 50))
    const ios = Math.round(total * 0.22)
    const android = Math.round(total * 0.27)
    const unknown = k % 4 === 0 ? 1 : 0
    newByDay[day] = {
      new_total: total,
      new_saved: saved,
      new_guest: total - saved,
      ios,
      android,
      web: total - ios - android - unknown,
      unknown,
      d1_back: i === 0 ? null : Math.round(total * (0.06 + (k % 4) / 60)),
    }
    // The old app's days (before games were recorded) have new accounts only.
    const before = day < GAMES_FROM
    const talk = before ? 0 : 3 + (k % 6) + (i % 7 === 4 ? 60 : 0)
    const sketch = before ? 0 : 2 + (k % 5) + (i % 7 === 4 ? 30 : 0)
    const online = before || k % 3 === 0 ? 0 : 1 + (k % 4)
    activity.push({
      day,
      active: before ? 0 : 60 + k * 4,
      played: before ? 0 : 9 + k,
      games: talk + sketch,
      games_talk: talk,
      games_sketch: sketch,
      games_other: 0,
      games_private: talk + sketch - online,
      games_online: online,
      games_room_unknown: 0,
      member_views: 4 + (k % 7),
      member_taps: k % 3,
      purchases: k % 9 === 0 ? 1 : 0,
    })
  }
  const opened = Object.entries(newByDay)
    .filter(([d]) => d < today)
    .reduce((n, [, v]) => n + v.new_total, 0)
  const real: StatsSet = {
    new_by_day: newByDay,
    activity_by_day: activity,
    groups_by_day: groups,
    funnel: {
      from: shiftDay(today, -(days - 1)),
      to: shiftDay(today, -1),
      opened,
      first_run_done: Math.round(opened * 0.9),
      into_room: Math.round(opened * 0.17),
      finished_game: Math.round(opened * 0.05),
      came_back_d1: Math.round(opened * 0.07),
      came_back_d1_finished: Math.round(opened * 0.02),
      came_back_later: Math.round(opened * 0.1),
    },
    sources: {
      languages: [
        { lang: 'en', n: Math.round(opened * 0.58) },
        { lang: 'es', n: Math.round(opened * 0.09) },
        { lang: 'ru', n: Math.round(opened * 0.07) },
        { lang: 'hi', n: Math.round(opened * 0.07) },
        { lang: 'bn', n: Math.round(opened * 0.05) },
        { lang: 'zh-Hans', n: Math.round(opened * 0.05) },
        { lang: 'id', n: Math.round(opened * 0.04) },
        { lang: 'pt-BR', n: Math.round(opened * 0.03) },
        { lang: 'ar', n: Math.round(opened * 0.02) },
      ],
      invite_shares: 14,
      joins_by_code: 31,
      joins_from_list: 6,
      saved_google: 28,
      saved_apple: 17,
      saved_email: 41,
      friend_adds: { username: 9, room: 3, code: 2 },
      creator_invites_claimed: 3,
      country: null,
    },
  }
  const test = mockTest(days, today)
  return {
    generated_at: '2026-12-10T04:30:00Z',
    tz: 'America/New_York',
    days,
    today,
    version: 'admin-groups-1213',
    groups_live: true,
    history_from: shiftDay(today, -(history - 1)),
    live_from: shiftDay(today, -Math.min(days - 1, 13)),
    ...real,
    real,
    all: addSets(real, test),
    test,
    ms: 88,
  }
}

/** Made-up test accounts (QA guests on the web, the test fleet's games), shaped like the server's 'test' set. */
function mockTest(days: number, today: string): StatsSet {
  const newByDay: Record<string, NewDay> = {}
  const activity: ActivityDay[] = []
  const groups: Record<string, GroupsDay> = {}
  for (let i = 0; i < days; i++) {
    const day = shiftDay(today, -i)
    const k = (i * 13 + 5) % 11
    const before = day < GAMES_FROM
    if (!before) groups[day] = { groups_played: 2 + (k % 3), groups_new: k % 3, groups_returned: 0, groups_players: 20 + k, hosts: 6 + k, hosts_new_person: k % 4 }
    const total = before ? 4 : 24 + k * 5
    const android = k % 3 === 0 ? 6 : 2
    newByDay[day] = {
      new_total: total,
      new_saved: 3,
      new_guest: total - 3,
      ios: 0,
      android,
      web: total - android,
      unknown: 0,
      d1_back: i === 0 ? null : 1 + (k % 3),
    }
    activity.push({
      day,
      active: before ? 0 : total + 12,
      played: before ? 0 : 20 + k * 2,
      games: before ? 0 : 30 + k * 4,
      games_talk: before ? 0 : 18 + k * 2,
      games_sketch: before ? 0 : 12 + k * 2,
      games_other: 0,
      games_private: before ? 0 : 24 + k * 4,
      games_online: before ? 0 : 6,
      games_room_unknown: 0,
      member_views: 3,
      member_taps: 1,
      purchases: 0,
    })
  }
  const opened = Object.entries(newByDay)
    .filter(([d]) => d < today)
    .reduce((n, [, v]) => n + v.new_total, 0)
  return {
    new_by_day: newByDay,
    activity_by_day: activity,
    groups_by_day: groups,
    funnel: {
      from: shiftDay(today, -(days - 1)),
      to: shiftDay(today, -1),
      opened,
      first_run_done: Math.round(opened * 0.97),
      into_room: Math.round(opened * 0.8),
      finished_game: Math.round(opened * 0.6),
      came_back_d1: Math.round(opened * 0.08),
      came_back_d1_finished: Math.round(opened * 0.05),
      came_back_later: Math.round(opened * 0.12),
    },
    sources: {
      languages: [
        { lang: 'en', n: Math.round(opened * 0.8) },
        { lang: 'ru', n: Math.round(opened * 0.2) },
      ],
      invite_shares: 40,
      joins_by_code: 120,
      joins_from_list: 15,
      saved_google: 0,
      saved_apple: 0,
      saved_email: 12,
      friend_adds: { code: 6 },
      creator_invites_claimed: 0,
      country: null,
    },
  }
}

/** real + test, number by number (what the server sends as 'all'). */
function addSets(a: StatsSet, b: StatsSet): StatsSet {
  const addFlat = <T extends object>(x: T, y: T | undefined): T => {
    const out = { ...x } as Record<string, unknown>
    for (const [k, v] of Object.entries(y ?? {})) {
      const cur = out[k]
      if (typeof v === 'number') out[k] = (typeof cur === 'number' ? cur : 0) + v
    }
    return out as T
  }
  const newByDay: Record<string, NewDay> = {}
  for (const day of new Set([...Object.keys(a.new_by_day), ...Object.keys(b.new_by_day)])) {
    newByDay[day] = addFlat(a.new_by_day[day] ?? b.new_by_day[day], a.new_by_day[day] ? b.new_by_day[day] : undefined)
  }
  const groups: Record<string, GroupsDay> = {}
  for (const [day, g] of [...Object.entries(a.groups_by_day ?? {}), ...Object.entries(b.groups_by_day ?? {})]) groups[day] = groups[day] ? addFlat(groups[day], g) : g
  const langs = new Map<string, number>()
  for (const l of [...a.sources.languages, ...b.sources.languages]) langs.set(l.lang, (langs.get(l.lang) ?? 0) + l.n)
  const friends: Record<string, number> = { ...(a.sources.friend_adds ?? {}) }
  for (const [k, v] of Object.entries(b.sources.friend_adds ?? {})) friends[k] = (friends[k] ?? 0) + v
  return {
    new_by_day: newByDay,
    activity_by_day: a.activity_by_day.map((d) => addFlat(d, b.activity_by_day.find((x) => x.day === d.day))),
    groups_by_day: groups,
    funnel: a.funnel && b.funnel ? addFlat(a.funnel, b.funnel) : a.funnel ?? b.funnel,
    sources: {
      ...addFlat(a.sources, b.sources),
      languages: [...langs].map(([lang, n]) => ({ lang, n })).sort((x, y) => y.n - x.n),
      friend_adds: friends,
    },
  }
}
