/**
 * /admin as a Home Screen app (ADMIN-APP-1218): iPhone "Add to Home Screen", Android "Install app". The site is one page
 * (index.html) for every route, so the admin's own head is set here while /admin is open and put back when it closes:
 * the manifest link points at /admin.webmanifest (scope and start_url /admin) instead of /site.webmanifest (display
 * "browser", never offered as an app), the viewport gets viewport-fit=cover, and the Apple app tags are added. The
 * public pages keep their head as it was.
 *
 * Opened from the Home Screen (standalone), the page draws under the status bar (black-translucent): <html
 * data-admin-app> lets the header (shell.module.css) and the section bar (Admin.module.css) keep clear of the clock with
 * env(safe-area-inset-top). A link that leaves /admin opens in the browser (a new tab), so the app stays on the admin.
 */
import { useEffect } from 'react'

const MANIFEST = '/admin.webmanifest'
const SITE_MANIFEST = '/site.webmanifest'
const APP_META: ReadonlyArray<readonly [string, string]> = [
  ['mobile-web-app-capable', 'yes'],
  ['apple-mobile-web-app-capable', 'yes'],
  ['apple-mobile-web-app-title', 'Admin'],
  ['apple-mobile-web-app-status-bar-style', 'black-translucent'],
]

/** Opened from the Home Screen (Android / desktop install, or iPhone's own flag). */
export const isStandalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches || !!(navigator as { standalone?: boolean }).standalone)

/** Inside the admin: same site, and the path is /admin or below it (the sections are #hash links on /admin). */
const inAdmin = (url: URL) => url.origin === window.location.origin && (url.pathname === '/admin' || url.pathname.startsWith('/admin/'))

export function useAdminApp() {
  useEffect(() => {
    const head = document.head
    const undo: Array<() => void> = []

    // The manifest: the admin's own while /admin is open.
    let manifest = head.querySelector<HTMLLinkElement>('link[rel="manifest"]')
    if (manifest) {
      // /admin's own page (dist/_host/admin.html) already has the admin's manifest: leaving for a public page puts the
      // site's back.
      const was = manifest.getAttribute('href') === MANIFEST ? SITE_MANIFEST : manifest.getAttribute('href')
      manifest.setAttribute('href', MANIFEST)
      const el = manifest
      undo.push(() => (was === null ? el.removeAttribute('href') : el.setAttribute('href', was)))
    } else {
      manifest = document.createElement('link')
      manifest.rel = 'manifest'
      manifest.href = MANIFEST
      head.appendChild(manifest)
      const el = manifest
      undo.push(() => el.remove())
    }

    // The viewport: the page may draw under the status bar and the home indicator (the safe-area padding keeps it clear).
    const viewport = head.querySelector<HTMLMetaElement>('meta[name="viewport"]')
    if (viewport) {
      const was = viewport.content
      if (!/viewport-fit=/.test(was)) viewport.content = `${was}, viewport-fit=cover`
      undo.push(() => (viewport.content = was))
    }

    // The app tags (none of them are in index.html).
    for (const [name, content] of APP_META) {
      if (head.querySelector(`meta[name="${name}"]`)) continue
      const meta = document.createElement('meta')
      meta.name = name
      meta.content = content
      head.appendChild(meta)
      undo.push(() => meta.remove())
    }

    const root = document.documentElement
    root.setAttribute('data-admin-app', '')
    undo.push(() => root.removeAttribute('data-admin-app'))

    // In the app: links that leave /admin open in the browser. Capture on the document runs before React's own
    // handlers (on #root), so a router Link doesn't move the app to a public page.
    if (isStandalone()) {
      const leave = (e: MouseEvent) => {
        if (e.defaultPrevented || e.button !== 0) return
        const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
        if (!a || a.hasAttribute('download')) return
        let url: URL
        try {
          url = new URL(a.href, window.location.href)
        } catch {
          return
        }
        if (!/^https?:$/.test(url.protocol) || inAdmin(url)) return
        e.preventDefault()
        e.stopPropagation()
        window.open(url.href, '_blank', 'noopener')
      }
      document.addEventListener('click', leave, true)
      undo.push(() => document.removeEventListener('click', leave, true))
    }

    return () => undo.reverse().forEach((fn) => fn())
  }, [])
}
