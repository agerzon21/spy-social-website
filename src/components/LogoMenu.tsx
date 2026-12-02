import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { IoCheckmarkCircle, IoGlobeOutline, IoHelpCircleOutline, IoHome, IoLibrary, IoOpenOutline, IoTrendingUp } from 'react-icons/io5'
import { useT } from '../i18n'
import { PLAY_URL } from '../lib/playUrl'
import { sectionOf } from '../lib/siteHost'
import SiteLink from './SiteLink'
import Wordmark from './Wordmark'
import s from './LogoMenu.module.css'

/**
 * The SpySocial logo's menu in the header of every page on www, market. and archive.spysocial.app (site-nav-1202,
 * owner Dec 2): the same menu as play.spysocial.app's logo (the app's components/web/DeskLogoMenu, pc-logo-menu-1118),
 * the same rows, words, order and icons, drawn in the site's look (the language menu's card):
 *
 *   Game Home (Play)        play.spysocial.app
 *   ---
 *   Home (spysocial.app)    www's home page          ✓ on www's pages (but Help's)
 *   Black Market            market.spysocial.app     ✓ on the Market's pages
 *   The Archive             archive.spysocial.app    ✓ on the Archive's pages (its Ledger and Transparency too)
 *   Help                    www.spysocial.app/support ✓ there
 *
 * The part you're on is marked as the app marks Game Home: a tinted row and a check in place of the arrow. Every row
 * opens in this tab (the site's links do; the app opens them in a new tab only so the game keeps running).
 *
 * A menu button (aria-haspopup / aria-expanded): opening it puts the focus on the part you're on; Up / Down / Home /
 * End move; Tab leaves it (closed, the focus on to the header's next stop; Shift+Tab back to the logo); Escape or a tap
 * outside closes it, Escape with the focus back on the logo. Leaving the page closes
 * it. Logical sides throughout, so Arabic mirrors.
 */

type Key = 'game' | 'site' | 'market' | 'archive' | 'help'
type Row = { key: Key; icon: ReactNode; to?: string; href?: string }

const ROWS: readonly Row[] = [
  { key: 'game', icon: <IoHome />, href: `${PLAY_URL}/` },
  { key: 'site', icon: <IoGlobeOutline />, to: '/' },
  { key: 'market', icon: <IoTrendingUp />, to: '/market' },
  { key: 'archive', icon: <IoLibrary />, to: '/archive' },
  { key: 'help', icon: <IoHelpCircleOutline />, to: '/support' },
]

/** The part of the site a page is in (its canonical path's host; www's Support page is Help). */
function hereOf(pathname: string): Key {
  const section = sectionOf(pathname)
  if (section) return section
  return /^\/(support|help)(\/|$)/.test(pathname) ? 'help' : 'site'
}

/** `className` / `markClass`: the header's wordmark box and round mark (shell.module.css sizes them). */
const LogoMenu = ({ section, className = '', markClass = '' }: { section: boolean; className?: string; markClass?: string }) => {
  const t = useT()
  const w = t.header.siteMenu
  const { pathname } = useLocation()
  const here = hereOf(pathname)
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const menuId = useId()

  // Leaving the page closes it.
  useEffect(() => setOpen(false), [pathname])

  // Open: the part you're on takes the focus. A tap or click anywhere else closes it.
  useEffect(() => {
    if (!open) return
    menu.current?.querySelector<HTMLElement>('[aria-current]')?.focus({ preventScroll: true })
    const away = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [open])

  const close = (refocus: boolean) => {
    setOpen(false)
    if (refocus) button.current?.focus()
  }

  const leave = (back: boolean) => {
    setOpen(false)
    const logo = button.current
    if (!logo) return
    if (back) return logo.focus()
    const stops = [...document.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])')].filter(
      (el) => !menu.current?.contains(el) && el.tabIndex >= 0 && el.getClientRects().length > 0,
    )
    ;(stops[stops.indexOf(logo) + 1] ?? logo).focus()
  }

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const list = [...(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])]
    const at = list.indexOf(document.activeElement as HTMLElement)
    const go = (i: number) => list[(i + list.length) % list.length]?.focus()
    if (e.key === 'ArrowDown') go(at + 1)
    else if (e.key === 'ArrowUp') go(at - 1)
    else if (e.key === 'Home') go(0)
    else if (e.key === 'End') go(list.length - 1)
    else if (e.key === 'Escape') close(true)
    // Tab leaves the menu (review 1202: no trap): it closes and the focus goes on from the logo, as if the menu
    // weren't there (the rows go with it, so the browser's own Tab would start over from the page's top).
    else if (e.key === 'Tab') leave(e.shiftKey)
    else return
    e.preventDefault()
  }

  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setOpen(true)
    }
  }

  return (
    <div className={s.wrap} ref={wrap}>
      <button
        ref={button}
        type="button"
        className={`${s.logo} ${className}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={w.menu}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKey}
      >
        <Wordmark />
        {/* On a phone the Archive's and the Market's headers show the round mark instead, to leave their nav room. */}
        {section && <img className={markClass} src="/favicon.svg" alt="" width={34} height={34} decoding="async" />}
        <svg className={s.chevron} viewBox="0 0 10 6" aria-hidden="true" focusable="false">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div ref={menu} id={menuId} className={s.menu} role="menu" aria-label={w.menu} onKeyDown={onMenuKey}>
          {ROWS.map((row, i) => {
            const on = row.key === here
            const body = (
              <>
                <span className={s.icon} aria-hidden="true">
                  {row.icon}
                </span>
                <span className={s.label}>{w[row.key]}</span>
                <span className={on ? s.check : s.away} aria-hidden="true">
                  {on ? <IoCheckmarkCircle /> : <IoOpenOutline />}
                </span>
              </>
            )
            const common = {
              role: 'menuitem',
              tabIndex: -1,
              className: s.row,
              'aria-current': on ? ('true' as const) : undefined,
              onClick: () => setOpen(false),
            }
            return (
              <div key={row.key} role="none">
                {i === 1 && <div className={s.rule} role="separator" />}
                {row.href ? (
                  <a href={row.href} {...common}>
                    {body}
                  </a>
                ) : (
                  <SiteLink to={row.to!} {...common}>
                    {body}
                  </SiteLink>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default LogoMenu
