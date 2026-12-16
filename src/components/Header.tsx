import { Suspense, useEffect, useState } from 'react'
import { HostNav } from './hostNavChunk'
import { useLocation } from 'react-router-dom'
import Link from './SiteLink'
import { useT } from '../i18n'
import { LIVE } from '../lib/legalRelease'
import { SIGN_IN_URL } from '../lib/playUrl'
import { SHOP_URL } from '../lib/shop'
import LanguageMenu from './LanguageMenu'
import ThemeToggle from './ThemeToggle'
import LogoMenu from './LogoMenu'
import { sectionOf } from '../lib/siteHost'
import ui from './ui/ui.module.css'
import s from './shell.module.css'

/**
 * The logo and its menu (components/LogoMenu: the game, www's home, the Market, the Archive, Help; site-nav-1202),
 * Join a room (the home page's room-code box), once LIVE.merchShop is on the Shop (same tab), then the language menu
 * and the light / dark switch at the far end. Sticky on every page. On a phone the room link takes its short label,
 * so the two controls keep their room in every language. On archive.spysocial.app and market.spysocial.app the site's
 * own places follow the logo (components/HostNav). The Market and the Archive left the row for the logo's menu
 * (owner Dec 2: no link twice); the footer carries them too.
 * On the home page the bar is as wide as the page and clear over the hero; once the page has moved 40 px it takes its
 * ground (home-wow-1215).
 */

const Header = ({ isHome = false }: { isHome?: boolean }) => {
  const t = useT()
  // On archive.spysocial.app and market.spysocial.app, that site's places sit beside the wordmark (which still goes
  // to www's home); www's Join a room and Shop stay on a computer, where there's room (shell.module.css).
  const section = sectionOf(useLocation().pathname)
  const [moved, setMoved] = useState(false)
  useEffect(() => {
    if (!isHome) return
    const read = () => setMoved(window.scrollY > 40)
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [isHome])
  return (
    <header className={[s.header, isHome ? s.headerHome : '', isHome && moved ? s.headerMoved : '', section ? s.headerHost : ''].filter(Boolean).join(' ')}>
      <div className={`${ui.wrap} ${s.bar}`}>
        {/* The logo opens the site's menu (LogoMenu, site-nav-1202): the game, www's home, the Market, the Archive, Help. */}
        <LogoMenu section={!!section} className={s.home} markClass={s.homeMark} />
        {section && (
          <Suspense fallback={<div className={s.hostNav} />}>
            <HostNav section={section} />
          </Suspense>
        )}
        <div className={s.tools}>
          <nav className={s.nav} aria-label={t.header.nav}>
            <Link to="/#join" className={`${s.navLink} ss-hit`}>
              <span className={s.long}>{t.header.join}</span>
              <span className={s.short} aria-hidden="true">
                {t.header.joinShort}
              </span>
            </Link>
            {LIVE.webSignIn && (
              <a href={SIGN_IN_URL} className={s.navLink}>
                {t.header.signIn}
              </a>
            )}
            {LIVE.merchShop && (
              <a href={SHOP_URL} className={`${s.navLink} ${s.shopLink}`}>
                {t.header.shop}
              </a>
            )}
          </nav>
          <div className={s.controls}>
            <LanguageMenu />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
