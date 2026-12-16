/**
 * An invite link made in the PC app on Steam (app repo lib/desktopApp markPcLink, STEAM-0111-1214): /join/<code>,
 * /join/f/<token> and /join/e/<id> with `pc=1`. Valve allows no links to other stores, so those pages then offer Play in
 * Your Browser and the room's code only: no App Store or Google Play button, and no Open in SpySocial, whose way out
 * without the app is the store. A phone with the app never gets here: the link opens the app itself (Universal Links, App
 * Links). public/lang.js marks <html data-pc-link> for the same links, so the build's drawn HTML shows no store button
 * before React has taken it over (index.css). No imports (scripts/fromPc_test.ts).
 *
 * The whole visit (STEAM-LINKS-1214): the Steam build marks every link to this site, the home page it shares too, and
 * <html data-pc-link> stays while the visitor moves between pages. `pcVisit()` reads it; `keepPc()` carries the mark to
 * the next address (the browser version's invite page, the Market, the Archive), so no page after it shows a store either.
 */
export function fromPc(params: URLSearchParams): boolean {
  return params.get('pc') === '1'
}

/** This page load came from the PC app on Steam (public/lang.js). Draw by it through useClientValue: the build can't know. */
export function pcVisit(): boolean {
  return typeof document !== 'undefined' && document.documentElement.hasAttribute('data-pc-link')
}

/** `url` with the mark, before any anchor, once. Pure. */
export function keepPc(url: string): string {
  if (/[?&]pc=1(?:[&#]|$)/.test(url)) return url
  const hash = url.indexOf('#')
  const head = hash < 0 ? url : url.slice(0, hash)
  return `${head}${head.includes('?') ? '&' : '?'}pc=1${hash < 0 ? '' : url.slice(hash)}`
}

/** What an invite page shows. `web`: the room in the browser version, null while that is closed. `stores`: the page's own rule. */
export function inviteWays(o: { pc: boolean; mobile: boolean; stores: boolean; web: string | null }): { browser: boolean; app: boolean; stores: boolean } {
  if (o.pc) return { browser: !!o.web, app: false, stores: false }
  return { browser: !o.mobile && !!o.web, app: o.mobile, stores: o.stores }
}
