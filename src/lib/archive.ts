/**
 * The Archive (archive.spysocial.app, its own host: lib/siteHost; www.spysocial.app/archive sends there): every Unique, read from the app's
 * ledger function without an account (app repo supabase/functions/ledger, ops `uniques` and `unique`: the database's
 * mint_unique_public, 20261225300000). Its answers never carry a player's id or tag; a copy's holders are numbered by
 * their first appearance on its own ledger lines. One Unique's page (op unique) may name its holder today by @username,
 * only when the server allows it (archive-holder-1110: an adult with a public profile; never a minor, an account with no
 * birth year, a guest, a banned or paused account or the test fleet): holderOf. Cached 60 s at the function; a busy
 * answer is tried again.
 *
 * The words and tables come from the app's own code (public/archive/data/<lang>.json, scripts/archive-data/run.sh):
 * a copy's float read digit by digit gives its attributes exactly as the app's certificate lists them, and its serial
 * its codename, so a Unique minted after the export still reads right. The pictures (public/archive/art) are the app's
 * own Unique tiles, drawn from each copy's float (scripts/archive-art/run.sh); a copy minted since is drawn by the
 * archive-art job within minutes (loadLiveIndex) and until then shows its own name and colour on a plain card
 * (ownArtOf), never its plain Legendary.
 */
import type { LangCode } from '../i18n'
import { early } from './early'
import { LIVE } from './legalRelease'

/**
 * site-qa-1113 (layout shift): until the server says otherwise, the Archive's and the Market's pages are the beta's, so
 * their beta notice shows from the first paint (it used to arrive with the data and push the page down, CLS 0.58-0.92).
 * A server answer that isn't the beta's takes it away; the launch build (LIVE.launchSite) starts without it.
 */
export const BETA_UNTIL_TOLD: boolean = !LIVE.launchSite

/**
 * site-ledger-cache-1203: on archive.* and market.* the read goes through our own /api/ledger (vercel.json rewrites it to
 * the ledger function), so Vercel's CDN keeps each answer 60 s (+ 300 s stale-while-revalidate) instead of every visitor
 * reaching the database. Keep in step with vite.config.ts earlyScript, whose head start must ask for the same address.
 */
const LEDGER_DIRECT = `${String(import.meta.env.VITE_SUPABASE_URL ?? '').replace(/\/$/, '')}/functions/v1/ledger`
const LEDGER_URL =
  typeof location !== 'undefined' && /^(archive|market)\./.test(location.hostname) ? '/api/ledger' : LEDGER_DIRECT

export type CopyStatus = 'held' | 'listed' | 'burned'
export type CopySource = 'intercept' | 'trade_up' | 'other'

/** One Unique in the browse list (op=uniques). */
export type ArchiveCopy = {
  item_kind: 'avatar' | 'title'
  item_code: string
  serial: number
  set: string
  /** "0." and 16 digits. */
  float: string
  pattern: number | null
  minted_at: string
  source: CopySource
  tier: number | null
  status: CopyStatus
  price: number | null
  last_sale: number | null
  last_sale_at: string | null
  sales: number
  /**
   * The holder today on the grid's cards (owner Nov 13: "Held by @name"), the same keys and the same rule as op unique's
   * (_unique_holder_named). Absent until mint_unique_public's op uniques sends them: the card then says "Held" as before.
   */
  holder_handle?: string | null
  profile_url?: string | null
}

export type ArchiveSet = {
  code: string
  track: string
  names: Record<string, string>
  season: string
  season_number: number
  season_names: Record<string, string>
}

export type ArchiveList = {
  chain?: string
  notice?: string
  sets: ArchiveSet[]
  items: { code: string; set: string; item_kind: string; item_code: string; minted: number; burned: number }[]
  copies: ArchiveCopy[]
}

export type HistoryEvent = {
  seq: number
  at: string
  event: 'minted' | 'tradable' | 'sold' | 'sale_undone' | 'traded' | 'moved' | 'burned' | string
  retro: boolean
  burn: 'trade_up' | 'shred' | 'other' | null
  /** A removal's reason and case (ledger_reasons_1111): {code, ref}; absent before that server file. */
  removal?: { code: string; ref?: string } | null
  from: number | null
  to: number | null
  price: number | null
  sale_state: 'protected' | 'final' | 'undone' | null
}

/** One Unique's page (op=unique). */
export type ArchiveUnique = {
  chain?: string
  notice?: string
  copy_id: number
  collectible: string
  item_kind: 'avatar' | 'title'
  item_code: string
  serial: number
  float: string
  pattern: number | null
  minted_at: string
  recorded_at: string
  source: CopySource
  tier: number | null
  inputs: number | null
  how: Record<string, string> | null
  rule: string
  tradable: boolean
  evidence_sha256: string
  ledger_seq: number
  set: ArchiveSet | null
  /** removed / removed_by: copies taken away for integrity, by reason (ledger_reasons_1111; absent before it). */
  item: { minted: number; burned: number; held: number; serials: number[]; removed?: number; removed_by?: Record<string, number> }
  /** The copy's removal: {code, ref, at} when it was taken away for integrity (ledger_reasons_1111), else null / absent. */
  removed?: { code: string; ref?: string; at: string } | null
  status: CopyStatus
  status_at: string | null
  listing: { price: number; listed_at: string } | null
  holders: number
  /**
   * The holder today (archive-holder-1110, server 20261231997000_archive_holder_1110): their username when the server
   * names them, null when it doesn't (private, under 18, unknown age...). Absent from a server before that file.
   */
  holder_handle?: string | null
  /** https://spysocial.app/profile/<username> alongside holder_handle, else null. */
  profile_url?: string | null
  history: HistoryEvent[]
}

/** A username as the app allows it (update_profile): the only kind the page shows or links. */
const HANDLE = /^[A-Za-z0-9_.]{3,30}$/
const PROFILE_URL = /^https:\/\/spysocial\.app\/profile\/([A-Za-z0-9_.]{3,30})$/

/**
 * Who holds a Unique, as its page says it: 'unknown' (a server before the holder keys, or a retired copy: the page says
 * what it said before), 'private' (Held privately) or 'named' with the handle and its profile link. Anything that
 * doesn't look right reads as private: the page never shows a name the server didn't send in the expected shape.
 */
export type HolderView = { kind: 'unknown' } | { kind: 'private' } | { kind: 'named'; handle: string; url: string }

export function holderOf(u: Pick<ArchiveUnique, 'status' | 'holder_handle' | 'profile_url'>): HolderView {
  if (u.status === 'burned' || !('holder_handle' in u) || u.holder_handle === undefined) return { kind: 'unknown' }
  const handle = u.holder_handle
  if (typeof handle !== 'string' || !HANDLE.test(handle)) return { kind: 'private' }
  const m = typeof u.profile_url === 'string' ? PROFILE_URL.exec(u.profile_url) : null
  // Linked at www directly: the server's spysocial.app address only redirects there (one hop saved; site-qa-1113).
  return m && m[1] === handle ? { kind: 'named', handle, url: `https://www.spysocial.app/profile/${handle}` } : { kind: 'private' }
}

/** The ledger can't be read now (busy, offline, or the Archive's reads aren't on the server yet). */
export class ArchiveBusy extends Error {}

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/**
 * One read of the ledger function (the Archive's and the Market's). 404: null (nothing there). A busy answer (429, 5xx)
 * or a dropped connection is tried again once (after a random pause, so a crowd doesn't return together); then ArchiveBusy ("archive 400" when the function doesn't know the op yet).
 */
export async function ledgerGet<T>(query: string): Promise<T | null> {
  for (let attempt = 0; ; attempt++) {
    let r: Response | null = null
    try {
      r = await (attempt === 0 ? early(`${LEDGER_URL}?${query}`) : fetch(`${LEDGER_URL}?${query}`))
    } catch {
      r = null
    }
    if (r?.ok) return (await r.json()) as T
    if (r?.status === 404) return null
    const retry = !r || r.status === 429 || r.status >= 500
    if (!retry || attempt >= 1) throw new ArchiveBusy(r ? `archive ${r.status}` : 'archive unreachable')
    const after = Number(r?.headers.get('retry-after'))
    await wait(Number.isFinite(after) && after > 0 ? Math.min(after, 8) * 1000 : 1000 + Math.random() * 1500)
  }
}

let listCache: { at: number; p: Promise<ArchiveList | null> } | null = null
/** Every Unique (kept a minute in this tab: the home page and the browse page share it). */
export function fetchUniques(): Promise<ArchiveList | null> {
  if (listCache && Date.now() - listCache.at < 60_000) return listCache.p
  const p = ledgerGet<ArchiveList>('op=uniques')
  p.catch(() => {
    listCache = null
  })
  listCache = { at: Date.now(), p }
  return p
}

const uniqueCache = new Map<string, { at: number; p: Promise<ArchiveUnique | null> }>()
/** One Unique's page (kept 30 s in this tab: the host's entry starts the read before the page asks; speed-1111). */
export function fetchUnique(item: string, serial: number): Promise<ArchiveUnique | null> {
  const key = `${item}/${serial}`
  const kept = uniqueCache.get(key)
  if (kept && Date.now() - kept.at < 30_000) return kept.p
  const p = ledgerGet<ArchiveUnique>(`op=unique&item=${encodeURIComponent(item)}&serial=${serial}`)
  p.catch(() => uniqueCache.delete(key))
  uniqueCache.set(key, { at: Date.now(), p })
  return p
}

// ------------------------------------------------------------------ the app's words and tables

export type AttrValue = { id: string; name: string; hex?: string | null }
export type AttrSpec = { id: string; place: number; label: string; values: AttrValue[] }
export type ItemData = {
  kind: 'avatar' | 'title'
  name: string
  kindLine: string
  pool: string
  offset: number
  palette: boolean
  attrs: AttrSpec[]
}
export type ArchiveData = {
  lang: string
  words: { unique: string; legendary: string; tiers: string[] }
  palettes: { id: string; base: string | null; name: string }[]
  items: Record<string, ItemData>
  codenames: { template: string; mods: string[]; nouns: Record<string, string[]> }
}

const dataCache = new Map<string, Promise<ArchiveData | null>>()
export function loadArchiveData(code: LangCode | string): Promise<ArchiveData | null> {
  let p = dataCache.get(code)
  if (!p) {
    p = early(`/archive/data/${code}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<ArchiveData>) : null))
      .catch(() => null)
      .then((d) => d ?? (code === 'en' ? null : loadArchiveData('en')))
    dataCache.set(code, p)
  }
  return p
}

/**
 * The pictures drawn after this deploy (uq-autorender-1115): the archive-art job (.github/workflows/archive-art.yml,
 * scripts/archive-autorender) draws each new Unique with the same scripts within minutes of its mint and puts the
 * files in Storage (bucket archive-art, live/); vercel.json serves them at the same addresses as the committed ones
 * (/archive/art/..., a committed file first) and /archive/live/index.json lists them. Merged into the indexes below;
 * slow or missing (a local build, Storage down): nothing extra, the committed pictures and "Picture coming soon".
 */
export type LiveCopy = { f?: string; art?: 1; scene?: 1; item?: 1; worn?: 1; motion?: string[]; og?: string; t?: string }
const LIVE_WAIT_MS = 3000

/**
 * The Dec 3 reset (sites-after-reset-1202, coordinator: RESET_AT 2026-12-03T15:00:00Z): the beta chain is archived and
 * serials restart at #1, so a beta copy's picture (u-<item>-<serial>) would stand in for a new copy with the same item
 * and number. From the reset on, every copy the Archive lists was minted after it, so no beta picture is used: the
 * committed u-* pictures (all beta's; scripts/archive-autorender/drop-beta.py removes them in the post-reset push) and
 * the job's entries drawn before it (live index `t`) are left out, and a key the committed files still hold is left
 * out even when the job drew it again (the committed file would be served at that address). Until its new picture is
 * drawn, a copy shows its own name and colour on the plain card (ownArtOf).
 */
export const ARCHIVE_RESET_AT = '2026-12-03T15:00:00Z'
const afterReset = () => Date.now() >= Date.parse(ARCHIVE_RESET_AT)
const isCopyKey = (k: string) => /^u-[a-z0-9_]+-\d+(-[mf])?$/.test(k)
/** A committed file's key, kept unless the reset has passed (a copy's key: u-<item>-<serial>, worn -m / -f). */
const keepCommitted = (k: string) => !(afterReset() && isCopyKey(k))
/** The committed copies' keys (u-<item>-<serial>) of every picture kind, as loaded (the live index's guard). */
const committedCopies = new Set<string>()
const noteCommitted = (keys: Iterable<string>) => {
  for (const k of keys) if (isCopyKey(k)) committedCopies.add(k.replace(/-[mf]$/, ''))
}
let liveCache: Promise<Record<string, LiveCopy>> | null = null
export function loadLiveIndex(): Promise<Record<string, LiveCopy>> {
  if (!liveCache) {
    const read = early('/archive/live/index.json')
      .then((r) => (r.ok ? (r.json() as Promise<{ copies?: Record<string, LiveCopy> }>) : null))
      .then((j) => (j && typeof j.copies === 'object' && j.copies ? j.copies : {}))
      .then((copies) => {
        if (!afterReset()) return copies
        // After the reset: only pictures drawn since (t), never a key the committed (beta) files still serve.
        const at = Date.parse(ARCHIVE_RESET_AT)
        const kept: Record<string, LiveCopy> = {}
        for (const [k, c] of Object.entries(copies)) if (c && typeof c.t === 'string' && Date.parse(c.t) >= at && !committedCopies.has(k)) kept[k] = c
        return kept
      })
      .catch(() => ({}))
    liveCache = Promise.race([read, new Promise<Record<string, LiveCopy>>((ok) => setTimeout(() => ok({}), LIVE_WAIT_MS))])
  }
  return liveCache
}
const liveKeys = (live: Record<string, LiveCopy>, has: (c: LiveCopy) => unknown) => Object.keys(live).filter((k) => /^u-[a-z0-9_]+-\d+$/.test(k) && has(live[k]))

/** The pictures drawn so far (public/archive/art/index.json: the keys, and the job's since: loadLiveIndex). */
let artCache: Promise<Set<string>> | null = null
export function loadArtIndex(): Promise<Set<string>> {
  if (!artCache) {
    const committed = early('/archive/art/index.json')
      .then((r) => (r.ok ? (r.json() as Promise<string[]>) : []))
      .catch(() => [] as string[])
      .then((keys) => {
        noteCommitted(keys)
        return keys.filter(keepCommitted)
      })
    artCache = committed
      .then((keys) => Promise.all([keys, loadLiveIndex()]))
      .then(([keys, live]) => new Set([...keys, ...liveKeys(live, (c) => c.art)]))
      .catch(() => new Set<string>())
  }
  return artCache
}

/**
 * The copy's own picture, else its item's plain Legendary (`own` false: drawn after the pictures were made), else null
 * (an item newer than the pictures). `small`: the 320 px one, for the grid.
 */
export function artOf(art: Set<string>, item: string, serial?: number | null, small = false): { src: string; own: boolean } | null {
  const end = small ? '-s.webp' : '.webp'
  if (serial != null && art.has(`u-${item}-${serial}`)) return { src: `/archive/art/u-${item}-${serial}${end}`, own: true }
  if (art.has(`l-${item}`)) return { src: `/archive/art/l-${item}${end}`, own: false }
  return null
}

/**
 * The item alone and "See it worn" (archive-item-art-1111, owner Nov 11: no agent on a Unique's picture; the
 * standard agent only when asked): public/archive/item/<key>.webp (a wearable cut out of the app's own drawing,
 * transparent; a backdrop's scene) and public/archive/worn/<key>-m|f.webp (the standard agents wearing it), made by
 * scripts/archive-item-art. Celebrations, locals, titles and borders keep their full-frame picture (artOf).
 */
/** motion: the moving celebrations' loops (public/archive/motion/index.json: key -> ["*"] one file, or its languages). */
export type Looks = { item: Set<string>; worn: Set<string>; scene: Set<string>; motion: Record<string, string[]> }
let lookCache: Promise<Looks> | null = null
export function loadLookIndex(): Promise<Looks> {
  if (!lookCache) {
    const keys = (path: string) =>
      early(path)
        .then((r) => (r.ok ? (r.json() as Promise<string[]>) : []))
        .then((k) => {
          noteCommitted(k)
          return new Set(k.filter(keepCommitted))
        })
        .catch(() => new Set<string>())
    const motion = early('/archive/motion/index.json')
      .then((r) => (r.ok ? (r.json() as Promise<Record<string, string[]>>) : {}))
      .then((m) => {
        noteCommitted(Object.keys(m))
        return Object.fromEntries(Object.entries(m).filter(([k]) => keepCommitted(k))) as Record<string, string[]>
      })
      .catch(() => ({}))
    const files = Promise.all([keys('/archive/item/index.json'), keys('/archive/worn/index.json'), keys('/archive/scene/index.json'), motion])
    // The committed keys are noted before the live index is read (its guard).
    lookCache = files.then(([item, worn, scene, motion]) => Promise.all([item, worn, scene, motion, loadArtIndex().then(() => loadLiveIndex())])).then(
      ([item, worn, scene, motion, live]) => {
        // The job's pictures join the committed ones (a committed key keeps its own entry).
        for (const k of liveKeys(live, (c) => c.item)) item.add(k)
        for (const k of liveKeys(live, (c) => c.worn)) worn.add(`${k}-m`).add(`${k}-f`)
        for (const k of liveKeys(live, (c) => c.scene)) scene.add(k)
        const moving: Record<string, string[]> = { ...motion }
        for (const k of liveKeys(live, (c) => Array.isArray(c.motion) && c.motion.length)) if (!moving[k]) moving[k] = live[k].motion as string[]
        return { item, worn, scene, motion: moving }
      },
    )
  }
  return lookCache
}

/**
 * How a Unique's picture shows its item: in the display case (a wearable), framed on its wall (a backdrop), or its
 * scene filling the picture (a celebration, a local, a border: public/archive/scene, full-bleed, no case).
 */
/** The backdrops that move in the app (lib/avatar/legendaryBackdrops LIVE_BACKDROPS). */
const LIVE_BACKDROP_ITEMS: ReadonlySet<string> = new Set(['background_vault_zero', 'background_panel_break'])

/** A copy's float and pattern (the live backdrops draw its colours from them). */
export type CopyMark = { float: string; pattern: number | null; serial?: number | null }

/**
 * `live`: a moving Legendary backdrop (Vault Zero, Panel Break), drawn and moved on the page by the app's own code
 * (pages/archive/LiveBackdrop), full frame like a scene (owner Nov 11: no case, no frame on the wall); `alone` its
 * still picture (the small pins).
 */
export type ItemLook = {
  kind: 'case' | 'wall' | 'scene' | 'live'
  alone: string
  worn: { m: string; f: string } | null
  big?: boolean
  item?: string
  copy?: CopyMark | null
  /** A celebration's moving loop (pages/archive/SceneMotion): its key and the languages it has ("*": one for all). */
  motion?: { key: string; langs: string[] } | null
}

/** The copy's own look, else its item's plain Legendary's, else null (not drawn this way yet: the tile as it is). */
export function lookOf(looks: Looks, item: string, serial?: number | null, small = false, copy: CopyMark | null = null): ItemLook | null {
  // The two moving Legendary backdrops: always live, a copy in its colours, else the designed Legendary.
  if (LIVE_BACKDROP_ITEMS.has(item)) {
    const own = serial != null && looks.item.has(`u-${item}-${serial}`)
    // The copy's colours come from its float through the app's own engine (pages/archive/LiveBackdrop), drawn or not.
    return { kind: 'live', alone: own ? `/archive/item/u-${item}-${serial}.webp` : '', worn: null, item, copy: serial != null ? copy : null }
  }
  // A copy: its own pictures only (unique-look-1115: never its plain Legendary's in its ring; none drawn this way, its
  // own tile as it is). The plain Legendary (no serial: the Market's) its own.
  const pick = (set: Set<string>) => (serial != null ? (set.has(`u-${item}-${serial}`) ? `u-${item}-${serial}` : null) : set.has(`l-${item}`) ? `l-${item}` : null)
  // An item alone first (a wearable, a backdrop, the border lifted off its scene), else a scene filling the frame.
  const key = pick(looks.item)
  if (!key) {
    // A celebration or a local: its loop where one is made (its still a frame of it, in the reader's language where it
    // has words: SceneMotion picks), else its scene picture.
    const mk = pick(new Set(Object.keys(looks.motion)))
    if (mk) {
      const langs = looks.motion[mk]
      return { kind: 'scene', alone: `/archive/motion/${mk}${langs.includes('*') ? '' : '.en'}.poster.webp`, worn: null, motion: { key: mk, langs } }
    }
    const sc = pick(looks.scene)
    return sc ? { kind: 'scene', alone: `/archive/scene/${sc}${small ? '-s' : ''}.webp`, worn: null } : null
  }
  const worn = looks.worn.has(`${key}-m`) && looks.worn.has(`${key}-f`) ? { m: `/archive/worn/${key}-m.webp`, f: `/archive/worn/${key}-f.webp` } : null
  // A border is a frame round nothing: shown larger in the case so it reads like the other items (owner Nov 11).
  return { kind: 'case', alone: `/archive/item/${key}.webp`, worn, big: item.startsWith('frame_') }
}

/**
 * A copy's own picture, or null while it isn't drawn yet (unique-look-1115, owner Nov 15: "every unique is different ...
 * Legendaries are for market.spysocial.app"): a Unique's card and page never stand its plain Legendary in for it; they
 * show the copy's own name and colour on a plain card until scripts/archive-art draws it.
 */
export function ownArtOf(art: Set<string>, item: string, serial: number, small = false): { src: string; own: true } | null {
  const a = artOf(art, item, serial, small)
  return a?.own ? { src: a.src, own: true } : null
}

/** A picture by its key (the float page's examples: x-cat-d1-3). */
export const artKey = (key: string, small = false) => `/archive/art/${key}${small ? '-s' : ''}.webp`

/** #00042: a Unique's number as the app's badge writes it. */
export function serialText(n: number): string {
  return `#${String(Math.max(0, Math.floor(n))).padStart(5, '0')}`
}

/** The float's decimal digit at place 1..16 (the app reads the first six: lib/unique/digits). */
export function floatDigit(float: string, place: number): number {
  const d = float.split('.')[1] ?? ''
  return Number(d[place - 1] ?? 0) || 0
}

/** The float's first six digits: what every look reads (the app's lib/unique/floatText visualSeed). */
function lookDigits(float: string): string {
  return (float.split('.')[1] ?? '').replace(/\D/g, '').padEnd(6, '0').slice(0, 6)
}

export type CopyAttribute = { id: string; place: number; label: string; value: string; hex: string | null; digit: number }

/** The copy's attributes, digit by digit, as the app's certificate lists them. */
export function attributesOf(data: ArchiveData | null, item: string, float: string): CopyAttribute[] {
  const it = data?.items[item]
  if (!it) return []
  const digits = lookDigits(float)
  return it.attrs.map((a) => {
    const digit = Number(digits[a.place - 1] ?? 0)
    const v = a.values[digit % a.values.length]
    return { id: a.id, place: a.place, label: a.label, value: v?.name ?? '', hex: v?.hex ?? null, digit }
  })
}

const ROMAN: [number, string][] = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
function roundMark(round: number): string {
  let n = round
  let out = ''
  for (const [v, r] of ROMAN) while (n >= v) { out += r; n -= v }
  return round <= 1 ? '' : out
}

/** A ru mood word's form by its noun's gender ("m|f|n|p"). */
const GENDER_FORM: Readonly<Record<string, number>> = { m: 0, f: 1, n: 2, p: 3 }

/**
 * The mood word in the noun's gender, as the app's lib/unique/codename agreeMod (app ru-codenames-1118): ru mood words
 * are their four forms "m|f|n|p" and ru nouns carry :m / :f / :n / :p («Полуночные усы», «Бархатная лапа»); a plain
 * mood word is used as it is.
 */
export function agreeMod(mod: string, gender: string | undefined): string {
  if (!mod.includes('|')) return mod
  const forms = mod.split('|')
  return forms[GENDER_FORM[gender ?? 'm'] ?? 0] ?? forms[0]
}

/** The copy's codename ("Midnight Whiskers"), the app's shuffle of its item's 128 names (lib/unique/codename). */
export function codenameOf(data: ArchiveData | null, item: string, serial: number): string | null {
  const it = data?.items[item]
  if (!it || !data || serial < 1) return null
  const nouns = data.codenames.nouns[it.pool]
  if (!nouns) return null
  const s = Math.round(serial)
  const round = Math.floor((s - 1) / 128) + 1
  const k = ((s - 1) % 128) + 1
  const n = (it.offset + k * 53) % 128
  const [noun, gender] = (nouns[Math.floor(n / 16)] ?? '').split(':')
  const of = gender === 'f' ? 'की' : gender === 'p' ? 'के' : 'का'
  const name = data.codenames.template.replace('{{mod}}', agreeMod(data.codenames.mods[n % 16] ?? '', gender)).replace('{{noun}}', noun).replace('{{of}}', of)
  const mark = roundMark(round)
  return mark ? `${name} ${mark}` : name
}

/**
 * The copy's full name on one line, as the app writes it (codename-1118; app 62.15.2 lib/unique/codename uniqueFullName,
 * owner 2026-11-18): its codename first, then the Legendary it was minted from with its number ("Onyx Dispatch · Paper
 * Plane #00037"). No codename (an item with no pool): the base name and the number.
 */
export function copyNameOf(data: ArchiveData | null, item: string, serial: number): string {
  const code = codenameOf(data, item, serial)
  const base = `${nameOf(data, item)} ${serialText(serial)}`
  return code ? `${code} · ${base}` : base
}

/** The copy's main colour (its digit-2 colour's swatch), for a glow behind its picture. */
export function swatchOf(data: ArchiveData | null, item: string, float: string): string | null {
  return attributesOf(data, item, float).find((a) => a.place === 2)?.hex ?? null
}

/** The item's kind for the browse page's filter: what it is in the app. */
export type ItemType = 'celebration' | 'wearable' | 'border' | 'backdrop' | 'title'
export function itemType(code: string, kind: string): ItemType {
  if (kind === 'title') return 'title'
  if (code.startsWith('celebration_') || code.startsWith('local_')) return 'celebration'
  if (code.startsWith('frame_')) return 'border'
  if (code.startsWith('background_')) return 'backdrop'
  return 'wearable'
}

export const nameOf = (data: ArchiveData | null, code: string) => data?.items[code]?.name ?? code.replace(/^[a-z]+_/, '').split('_').map((w) => w[0]?.toUpperCase() + w.slice(1)).join(' ')

/** The page's own address for a copy. */
export const uniquePath = (item: string, serial: number) => `/archive/u/${encodeURIComponent(item)}/${serial}`
