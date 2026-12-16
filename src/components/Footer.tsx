import RouterLink from './SiteLink'
import { useLang, useT } from '../i18n'
import { GUIDES_LABEL } from '../guides/meta'
import { useClosed } from '../lib/betaSignup'
import { LIVE, LLC_SINCE, ONLINE_SAFETY_TEXT } from '../lib/legalRelease'
import { currentPlatform } from '../lib/platform'
import { useClientValue } from '../lib/clientValue'
import { keepPc, pcVisit } from '../lib/fromPc'
import { PLAY_URL, SIGN_IN_URL } from '../lib/playUrl'
import { SHOP_URL } from '../lib/shop'
import MakerCredit from './MakerCredit'
import SocialLinks from './SocialLinks'
import Wordmark from './Wordmark'
import s from './shell.module.css'

// `to` is a route on this site; `href` leaves it (same tab).
interface FooterLinkItem {
  label: string
  to?: string
  href?: string
}

const FooterLink = ({ label, to, href }: FooterLinkItem) =>
  to ? (
    <RouterLink to={to} className={s.link}>{label}</RouterLink>
  ) : (
    <a href={href} className={s.link}>{label}</a>
  )

const FooterColumn = ({ id, title, links, className }: { id: string; title: string; links: FooterLinkItem[]; className?: string }) => (
  <nav aria-labelledby={id} className={className}>
    <p id={id} className={s.colTitle}>
      {title}
    </p>
    <ul className={s.list}>
      {links.map((link) => (
        <li key={link.to ?? link.href}>
          <FooterLink {...link} />
        </li>
      ))}
    </ul>
  </nav>
)

// On the home page as wide as its frame (wow.module.css .wide), on every other page as wide as that page (ui .wrap).
// A computer: the big wordmark, tagline and social icons left, the three link columns right (Explore, the longest, in
// two). A phone: stacked, Play and Legal & Safety in one column beside Explore. Then one quiet line: the copyright, and
// at its end who built the site (MakerCredit). Every link is a 44 px row on a touch screen.
const Footer = () => {
  // The browser version, on a computer once it's live (LIVE.browserLinks); phones keep the app.
  const showBrowser = useClientValue(() => LIVE.browserLinks && currentPlatform() === 'desktop', false)
  // A visit from the PC app on Steam (lib/fromPc) keeps its mark on the way there.
  const pc = useClientValue(pcVisit, false)

  // The Beta 2 playtest link shows only while sign-ups are open, and never in the launch version (/beta goes home).
  const betaClosed = useClosed()

  const t = useT()
  const f = t.footer
  const { lang } = useLang()
  // Three columns of about six: Play (the game, its rules and help), Explore (what's happening and where to look
  // things up), Legal & Safety.
  const play: FooterLinkItem[] = [
    ...(showBrowser ? [{ label: LIVE.webPlayClosed ? f.browserAccount : f.browser, href: pc ? keepPc(`${PLAY_URL}/`) : PLAY_URL }] : []),
    ...(LIVE.webSignIn ? [{ label: f.signIn, href: SIGN_IN_URL }] : []),
    ...(betaClosed || LIVE.launchSite || LIVE.beta2Off ? [] : [{ label: f.beta, to: '/beta' }]),
    { label: f.rules, to: '/rules' },
    // The Game Night rules, once they're live (LIVE.gameNightRules).
    ...(LIVE.gameNightRules ? [{ label: f.gameNightRules, to: '/game-night-rules' }] : []),
    { label: t.header.siteMenu.help, to: '/support' },
    { label: f.contact, to: '/contact-us' },
  ]
  const explore: FooterLinkItem[] = [
    // News and announcements (news-1122).
    { label: f.news, to: '/news' },
    { label: f.whatsNew, to: '/whats-new' },
    // The free guides (site-guides-1214): word lists, printable rules, games for three.
    { label: GUIDES_LABEL[lang], to: '/guides' },
    // The roadmap, once the owner has approved it (LIVE.roadmap).
    ...(LIVE.roadmap ? [{ label: f.roadmap, to: '/roadmap' }] : []),
    // The Black Market's prices (LIVE.marketSite).
    ...(LIVE.marketSite ? [{ label: f.market, to: '/market' }] : []),
    // The Archive (archive.spysocial.app; LIVE.mintedCollectibles and LIVE.uniqueArchive, as its routes).
    ...(LIVE.mintedCollectibles && LIVE.uniqueArchive ? [{ label: t.header.siteMenu.archive, to: '/archive' }] : []),
    // The press kit (press-page-1116).
    { label: f.press, to: '/press' },
    // The giveaways hub (Dec 2026): one card per platform's giveaway, each with its own rules page.
    { label: f.giveaways, to: '/giveaway' },
    // The community: the site's own /discord redirect (vercel.json), never the raw invite.
    { label: f.discord, href: 'https://www.spysocial.app/discord' },
    ...(LIVE.merchShop ? [{ label: f.shop, href: SHOP_URL }] : []),
  ]
  const legal: FooterLinkItem[] = [
    { label: f.privacy, to: '/privacy' },
    { label: f.terms, to: '/terms' },
    { label: f.childSafety, to: '/child-safety' },
    ...(ONLINE_SAFETY_TEXT ? [{ label: f.safety, to: '/safety' }] : []),
    { label: f.deleteAccount, to: '/delete-account' },
    // The transparency report (LIVE.transparencyPage).
    ...(LIVE.transparencyPage ? [{ label: f.transparency, to: '/transparency' }] : []),
  ]

  return (
    <footer className={s.footer}>
      <div className={s.frame}>
        <div className={s.top}>
          <div className={s.brand}>
            <RouterLink to="/" aria-label={t.header.home} className={s.brandLink}>
              <Wordmark />
            </RouterLink>
            <p className={s.tagline}>{f.tagline}</p>
            <SocialLinks />
          </div>
          <div className={s.cols}>
            <FooterColumn id="footer-play" title={f.play} links={play} />
            <FooterColumn id="footer-explore" title={f.explore} links={explore} className={s.explore} />
            <FooterColumn id="footer-legal" title={f.legal} links={legal} />
          </div>
        </div>
        <div className={s.bottom}>
          <p className={s.copy}>{f.rights(new Date().getFullYear(), LLC_SINCE ? 'SpySocial LLC' : undefined)}</p>
          <MakerCredit />
        </div>
      </div>
    </footer>
  )
}

export default Footer
