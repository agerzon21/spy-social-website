import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { LANGUAGES, matchLang, useLang, useT, type Strings } from '../i18n'
import { HELLO_STRINGS } from '../hello/strings'
import { LIVE, ONLINE_SAFETY_TEXT, STORES_OPEN } from '../lib/legalRelease'
import { LEDGER_DESCRIPTION_UNIQUES } from '../lib/ledgerScope'
import { canonicalPath, publicUrl } from '../lib/siteHost'
import { isEnglishOnly } from '../lib/englishOnly'
import { guidesOn } from '../guides/meta'
import GuideHead from './guides/GuideHead'

type PageKey = keyof Strings['meta']['titles']
type DescribedPage = keyof Strings['meta']['descriptions']

/**
 * Pages search engines shouldn't index: invites (/join, /join/<code>, /join/e/<id>), the account-email landings,
 * anything unknown (the 404 page, which the server answers with 200 like every route) and the roadmap until it's
 * announced (LIVE.roadmap). They get noindex and no alternates or canonical; vercel.json also sends X-Robots-Tag for
 * the fixed ones.
 */
const UNLISTED = new Set<PageKey>([
  'join',
  'joinEvent',
  'resetPassword',
  'confirmSuccess',
  'notFound',
  // The collectibles ledger is a public record to check, not a page to find in search.
  'ledger',
  ...(LIVE.roadmap ? [] : (['roadmap'] as const)),
  // The Beta 2 page is over once LIVE.beta2Off or LIVE.launchSite sends /beta home.
  ...(LIVE.launchSite || LIVE.beta2Off ? (['beta'] as const) : []),
])

/** Which page a path is, for its title. The home page takes the site's own title, anything unknown notFound's. */
function pageOf(path: string): PageKey | null {
  if (path === '/') return null
  if (path.startsWith('/join/e/')) return 'joinEvent'
  if (path === '/join' || path.startsWith('/join/')) return 'join'
  // The Archive: its home, every Unique, and each Unique's own page (its own title comes from the page's Helmet).
  if (LIVE.mintedCollectibles && LIVE.uniqueArchive && (path === '/archive' || path === '/archive/uniques' || path.startsWith('/archive/u/'))) return 'archive'
  // The Market: the Black Market's prices, every page of it (an item's page sets its own title in its Helmet).
  if (LIVE.marketSite && (path === '/market' || path.startsWith('/market/'))) return 'market'
  const pages: Record<string, PageKey> = {
    '/support': 'faq',
    '/contact-us': 'contact',
    '/rules': 'rules',
    // The Safety page's route exists only with the launch text (App.tsx); without it /safety is the 404 page.
    ...(ONLINE_SAFETY_TEXT ? { '/safety': 'safety' as const } : {}),
    // The Game Night rules' route exists only with LIVE.gameNightRules (App.tsx); without it, the 404 page.
    ...(LIVE.gameNightRules ? { '/game-night-rules': 'gameNightRules' as const } : {}),
    // The transparency page's route exists only with LIVE.transparencyPage (App.tsx); without it, the 404 page.
    ...(LIVE.transparencyPage ? { '/transparency': 'transparency' as const } : {}),
    '/privacy': 'privacy',
    '/terms': 'terms',
    '/child-safety': 'childSafety',
    '/giveaway': 'giveaway',
    '/instagram-giveaway': 'instagramGiveaway',
    '/threads-giveaway': 'threadsGiveaway',
    '/x-giveaway': 'xGiveaway',
    '/discord-giveaway': 'discordGiveaway',
    '/whats-new': 'whatsNew',
    '/roadmap': 'roadmap',
    '/press': 'press',
    '/news': 'news',
    // The ledger's route exists only with LIVE.mintedCollectibles (App.tsx); without it, the 404 page.
    ...(LIVE.mintedCollectibles ? { '/ledger': 'ledger' as const } : {}),
    '/beta': 'beta',
    '/delete-account': 'deleteAccount',
    '/reset-password': 'resetPassword',
    '/confirm-success': 'confirmSuccess',
  }
  return pages[path] ?? 'notFound'
}

/**
 * Every page's <head> in its language: <html lang> and dir (public/lang.js set them before the first paint; this
 * keeps them), the title and the page's own description, and for the pages search engines index, the canonical
 * address (the page in this language: ?lang=xx when the address asked for it) and the same page in the other nine
 * languages (?lang=xx, which public/lang.js reads), with the bare address as the default. A page that is English in
 * every language (lib/englishOnly) keeps the bare address as its canonical and has no other language's alternate. A page's own Helmet
 * (Agree, an expired confirmation link) can still set its title after this one.
 */
const PageHead = () => {
  const { pathname, search } = useLocation()
  const { lang, language } = useLang()
  const t = useT()
  // One address per page: no trailing slash (/privacy/ is /privacy). Named by its canonical path: archive.spysocial.app's
  // '/uniques' is '/archive/uniques' (lib/siteHost).
  const path = canonicalPath(pathname.replace(/\/+$/, '') || '/')
  const page = pageOf(path)
  const title = page ? `${t.meta.titles[page]} · ${t.meta.siteName}` : t.meta.defaultTitle
  const words = HELLO_STRINGS[lang]
  // Until the launch the site's own description doesn't name the stores: it says when the new version comes.
  const general = STORES_OPEN
    ? t.meta.description
    : `${t.meta.description.replace(words.storeTail, '')} ${words.soonLine}`
  // ledger-uniques-1111: with LIVE.ledgerUniquesOnly the ledger is described as the record of every Unique
  const description = page === 'ledger' && LIVE.ledgerUniquesOnly
    ? LEDGER_DESCRIPTION_UNIQUES[lang]
    // howto-truth-1117: with LIVE.gnRewardsRules the Game Night rules describe the rewards, not the night's titles
    : page === 'gameNightRules' && LIVE.gnRewardsRules
    ? t.meta.descriptions.gameNightRulesRewards
    : page && page in t.meta.descriptions ? t.meta.descriptions[page as DescribedPage] : general
  const indexed = !(page && UNLISTED.has(page))
  // The address search engines know it by: www.spysocial.app (the bare spysocial.app redirects there, vercel.json),
  // archive.spysocial.app or market.spysocial.app.
  const here = publicUrl(path)
  const asked = matchLang(new URLSearchParams(search).get('lang'))
  // English's address is the bare one (site-audit-1116): the server answers ?lang=en with the bare address's file, whose
  // canonical is the bare address, so the 'en' alternate names it too (an alternate must be a canonical address).
  const at = (code: string) => (code === 'en' ? here : `${here}?lang=${code}`)
  // A page that is English in every language (lib/englishOnly: Privacy, Terms, the giveaways' rules...) has one address,
  // the English one, and no other language's (seo-canonical-1224), as a guide not written in a language (GuideHead).
  const english = isEnglishOnly(path)
  const langs = english ? LANGUAGES.filter((l) => l.code === 'en') : LANGUAGES
  const canonical = asked === lang && !english ? at(lang) : here

  return (
    <Helmet htmlAttributes={{ lang, dir: language.rtl ? 'rtl' : 'ltr' }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:locale" content={language.og} />
      {!indexed && <meta name="robots" content="noindex" />}
      {indexed && <link rel="canonical" href={canonical} />}
      {indexed && langs.map((l) => <link key={l.code} rel="alternate" hrefLang={l.code} href={at(l.code)} />)}
      {indexed && <link rel="alternate" hrefLang="x-default" href={here} />}
    </Helmet>
  )
}

/** The page's <head>: a guide's own (site-guides-1214, guides/GuideHead), else the site's. */
const SiteHead = () => {
  const { pathname } = useLocation()
  const path = canonicalPath(pathname.replace(/\/+$/, '') || '/')
  const guide = guidesOn(LIVE.webPlayClosed).find((g) => g.path === path)
  return guide ? <GuideHead guide={guide} /> : <PageHead />
}

export default SiteHead
