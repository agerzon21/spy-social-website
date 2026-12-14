import { ChakraProvider, Box, extendTheme } from '@chakra-ui/react'
import { HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import { Global } from '@emotion/react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components'
import ScrollManager from './components/ScrollManager'
import OffHost from './components/OffHost'
import { HOST, sharedHere } from './lib/siteHost'
import Home from './pages/Home'
import { Suspense, useMemo } from 'react'
import { lazyPage } from './lib/lazyPage'
import { LIVE, ONLINE_SAFETY_TEXT } from './lib/legalRelease'
import { SKIN_CSS, theme } from './theme'
import { colorModeManager } from './theme/mode'
import ChakraModeBridge from './theme/ChakraModeBridge'
import ToastRegionLabels from './theme/ToastRegionLabels'
import { archiveRoutes, marketRoutes } from './routes/hostRoutes'
import { useLang } from './i18n'
import { guidesOn, type GuideKey } from './guides/meta'

// A chunk lost to a deploy reloads the page instead of leaving a blank screen (lib/lazyPage).
const page = lazyPage

// Every page but Home in its own chunk (Lighthouse 2026-11-02: the legal pages' text was most of the first load's
// unused JavaScript). The first visit to one of them loads its chunk; `page` handles a chunk lost to a new deploy.
const ResetPassword = page(() => import('./pages/ResetPassword'))
const NotFound = page(() => import('./pages/NotFound'))
const Privacy = page(() => import('./pages/Privacy'))
const Terms = page(() => import('./pages/Terms'))
const Rules = page(() => import('./pages/Rules'))
const Safety = page(() => import('./pages/Safety'))
const ChildSafety = page(() => import('./pages/ChildSafety'))
const Support = page(() => import('./pages/Support'))
const FAQ = page(() => import('./pages/FAQ'))
const Join = page(() => import('./pages/Join'))
const JoinEvent = page(() => import('./pages/JoinEvent'))
// A Unique's holder on the Archive links here (archive-holder-1110): the way into the app's profile. Nothing from the server.
const Profile = page(() => import('./pages/Profile'))
const WhatsNew = page(() => import('./pages/WhatsNew'))
const DeleteAccount = page(() => import('./pages/DeleteAccount'))
const ConfirmSuccess = page(() => import('./pages/ConfirmSuccess'))
const Agree = page(() => import('./pages/Agree'))
// Its own chunk: nothing links to it until LIVE.roadmap is on (the route works either way).
const Roadmap = page(() => import('./pages/Roadmap'))
// The press kit (press-page-1116): facts, descriptions, logos and screenshots for journalists and creators.
const Press = page(() => import('./pages/Press'))
// News and announcements (news-1122): one list, src/news/entries.ts; the home page's Latest strip links here.
const News = page(() => import('./pages/News'))
// The Game Night rules: the route exists only while LIVE.gameNightRules is on (off: the 404 page).
const GameNightRules = page(() => import('./pages/GameNightRules'))
// The minted-collectibles ledger: the route exists only while LIVE.mintedCollectibles is on (from genesis).
const Ledger = page(() => import('./pages/Ledger'))
const Transparency = page(() => import('./pages/Transparency'))
// The Beta 2 playtester page (linked from Reddit and Discord), its own chunk.
const Beta = page(() => import('./pages/Beta'))
// The giveaways hub (/giveaway: one card per platform's giveaway) and the Instagram giveaway's official rules
// (/instagram-giveaway, Dec 2026), English only like the legal pages.
const GiveawayHub = page(() => import('./pages/GiveawayHub'))
const InstagramGiveaway = page(() => import('./pages/InstagramGiveaway'))
// The Threads, X and Discord giveaways' rules (one module, three pages): not linked from the hub until each starts.
const ThreadsGiveaway = page(() => import('./pages/ThreadsGiveaway'))
const XGiveaway = page(() => import('./pages/XGiveaway'))
const DiscordGiveaway = page(() => import('./pages/DiscordGiveaway'))
// The free guides (site-guides-1214): the list and their addresses are src/guides/meta.ts's.
const GUIDE_PAGES: Record<GuideKey, { page: ReturnType<typeof page>; src: string }> = {
  hub: { page: page(() => import('./pages/guides/GuidesHub')), src: 'src/pages/guides/GuidesHub.tsx' },
  words: { page: page(() => import('./pages/guides/ImposterWords')), src: 'src/pages/guides/ImposterWords.tsx' },
  paper: { page: page(() => import('./pages/guides/PaperGame')), src: 'src/pages/guides/PaperGame.tsx' },
  three: { page: page(() => import('./pages/guides/ThreePlayers')), src: 'src/pages/guides/ThreePlayers.tsx' },
  call: { page: page(() => import('./pages/guides/VideoCall')), src: 'src/pages/guides/VideoCall.tsx' },
  browser: { page: page(() => import('./pages/guides/SketchBrowser')), src: 'src/pages/guides/SketchBrowser.tsx' },
}
const GUIDES_ON = guidesOn(LIVE.webPlayClosed)
// The owner's live stats (ADMIN-STATS-PAGE-1209): unlisted, noindex, not in the nav; owner-only data on the server.
const Admin = page(() => import('./pages/Admin'))

/**
 * www's pages the build renders to HTML (scripts/prerender.mjs, www-speed-1112), by address, each with its source file
 * (the build's manifest names the page's chunk and CSS by it): main.tsx loads the page's chunk before it hydrates that
 * HTML, and the prerender loads it before rendering. Home is in the app's own chunk. Pages whose route is off (their
 * switch) aren't rendered: their address keeps the plain app.
 */
const PRERENDERED: Record<string, { page: { preload: () => Promise<void> } | null; src: string }> = {
  '/': { page: null, src: 'src/pages/Home.tsx' },
  '/privacy': { page: Privacy, src: 'src/pages/Privacy.tsx' },
  '/terms': { page: Terms, src: 'src/pages/Terms.tsx' },
  '/rules': { page: Rules, src: 'src/pages/Rules.tsx' },
  ...(ONLINE_SAFETY_TEXT ? { '/safety': { page: Safety, src: 'src/pages/Safety.tsx' } } : {}),
  ...(LIVE.gameNightRules ? { '/game-night-rules': { page: GameNightRules, src: 'src/pages/GameNightRules.tsx' } } : {}),
  ...(LIVE.mintedCollectibles ? { '/ledger': { page: Ledger, src: 'src/pages/Ledger.tsx' } } : {}),
  ...(LIVE.transparencyPage ? { '/transparency': { page: Transparency, src: 'src/pages/Transparency.tsx' } } : {}),
  '/child-safety': { page: ChildSafety, src: 'src/pages/ChildSafety.tsx' },
  '/giveaway': { page: GiveawayHub, src: 'src/pages/GiveawayHub.tsx' },
  '/instagram-giveaway': { page: InstagramGiveaway, src: 'src/pages/InstagramGiveaway.tsx' },
  '/threads-giveaway': { page: ThreadsGiveaway, src: 'src/pages/ThreadsGiveaway.tsx' },
  '/x-giveaway': { page: XGiveaway, src: 'src/pages/XGiveaway.tsx' },
  '/discord-giveaway': { page: DiscordGiveaway, src: 'src/pages/DiscordGiveaway.tsx' },
  '/contact-us': { page: Support, src: 'src/pages/Support.tsx' },
  '/support': { page: FAQ, src: 'src/pages/FAQ.tsx' },
  '/whats-new': { page: WhatsNew, src: 'src/pages/WhatsNew.tsx' },
  '/roadmap': { page: Roadmap, src: 'src/pages/Roadmap.tsx' },
  '/press': { page: Press, src: 'src/pages/Press.tsx' },
  '/news': { page: News, src: 'src/pages/News.tsx' },
  ...(LIVE.launchSite || LIVE.beta2Off ? {} : { '/beta': { page: Beta, src: 'src/pages/Beta.tsx' } }),
  '/delete-account': { page: DeleteAccount, src: 'src/pages/DeleteAccount.tsx' },
  // /join alone (no code: the page says to open an invite); a room's /join/<code> stays the plain app.
  '/join': { page: Join, src: 'src/pages/Join.tsx' },
  ...Object.fromEntries(GUIDES_ON.map((g) => [g.path, GUIDE_PAGES[g.key]])),
}

/** The addresses the build renders to HTML on www and their pages' source files (scripts/prerender.mjs). */
export const PRERENDER_PAGES = Object.entries(PRERENDERED).map(([path, { src }]) => ({ path, src }))

/**
 * Pages whose address carries a value (a room's code, a username), drawn once per language for every such address
 * (archive-speed-1116): `path` is the address the build draws, `match` the addresses its file answers (vercel.json:
 * /join/<code> and /profile/<name> -> dist/_pre/<slug>/<lang>.html). The page draws nothing from the address until
 * React has taken the HTML over (Join, Profile: lib/clientValue), so the HTML is the same for every address.
 */
const SHELLS: { slug: string; path: string; match: RegExp; page: { preload: () => Promise<void> }; src: string }[] = [
  { slug: 'join-code', path: '/join/QZQZQ', match: /^\/join\/(?!e$|f$)[^/]+$/, page: Join, src: 'src/pages/Join.tsx' },
  { slug: 'profile', path: '/profile/zz_standin_zz', match: /^\/profile\/[^/]+$/, page: Profile, src: 'src/pages/Profile.tsx' },
]
export const PRERENDER_SHELLS = SHELLS.map(({ slug, path, src }) => ({ slug, path, src }))

/** Loads the chunk of the page at `path` (nothing to load for an address the build doesn't render, or Home). */
export function preloadPage(path: string): Promise<void> {
  const at = path.replace(/\/+$/, '') || '/'
  if (HOST !== 'main') return Promise.resolve()
  return PRERENDERED[at]?.page?.preload() || SHELLS.find((s) => s.match.test(at))?.page.preload() || Promise.resolve()
}

/** `helmetContext`: the build's renderer (src/prerender.tsx) reads each page's <head> from it; the browser passes none. */
function App({ helmetContext }: { helmetContext?: object } = {}) {
  // Arabic lays Chakra's own components out right to left too.
  const rtl = useLang().language.rtl
  const themed = useMemo(() => (rtl ? extendTheme({ direction: 'rtl' }, theme) : theme), [rtl])
  return (
    <HelmetProvider context={helmetContext}>
      {/* Chakra's colour mode reads the page's theme (public/theme.js, the header's switch) and stores nothing itself. */}
      <ChakraProvider theme={themed} colorModeManager={colorModeManager}>
        <ChakraModeBridge />
        <ToastRegionLabels />
        <Global styles={SKIN_CSS} />
        {/* Framer animations (What's New) stop under Reduce Motion, like the CSS ones (src/theme). */}
        <MotionConfig reducedMotion="user">
        <Box
          minH="100vh"
          width="100vw"
          maxWidth="100%"
          overflowX="clip"
          bg="ss.page"
          display="flex"
          flexDirection="column"
        >
          <ScrollManager />
          <Suspense fallback={<Box flex="1" bg="ss.page" />}>
            <Routes>
              {/* The Archive's and the Market's pages (routes/hostRoutes): on their own hosts in production their own lean
                  app serves them (src/hosts); here on a preview build (one host) and the dev server. */}
              {archiveRoutes}
              {marketRoutes}
              {/* www's pages a subdomain serves too, with its header nav (lib/siteHost SHARED: the Archive's Ledger and
                  Transparency); their canonical address stays www's. */}
              {HOST !== 'main' && LIVE.mintedCollectibles && sharedHere('/ledger') && <Route path="/ledger" element={<Layout><Ledger /></Layout>} />}
              {HOST !== 'main' && LIVE.transparencyPage && sharedHere('/transparency') && <Route path="/transparency" element={<Layout><Transparency /></Layout>} />}
              {/* www.spysocial.app's own pages: on the Archive's and the Market's hosts, the catch-all sends them there. */}
              {HOST === 'main' && (<>
              <Route path="/" element={<Layout isHome><Home /></Layout>} />
              <Route path="/reset-password" element={<Layout><ResetPassword /></Layout>} />
              <Route path="/confirm-success" element={<Layout><ConfirmSuccess /></Layout>} />
              <Route path="/privacy" element={<Layout><Privacy /></Layout>} />
              <Route path="/terms" element={<Layout><Terms /></Layout>} />
              <Route path="/rules" element={<Layout><Rules /></Layout>} />
              {ONLINE_SAFETY_TEXT && <Route path="/safety" element={<Layout><Safety /></Layout>} />}
              {LIVE.gameNightRules && <Route path="/game-night-rules" element={<Layout><GameNightRules /></Layout>} />}
              {LIVE.mintedCollectibles && <Route path="/ledger" element={<Layout><Ledger /></Layout>} />}
              {LIVE.transparencyPage && <Route path="/transparency" element={<Layout><Transparency /></Layout>} />}
              <Route path="/child-safety" element={<Layout><ChildSafety /></Layout>} />
              <Route path="/giveaway" element={<Layout><GiveawayHub /></Layout>} />
              <Route path="/instagram-giveaway" element={<Layout><InstagramGiveaway /></Layout>} />
              <Route path="/threads-giveaway" element={<Layout><ThreadsGiveaway /></Layout>} />
              <Route path="/x-giveaway" element={<Layout><XGiveaway /></Layout>} />
              <Route path="/discord-giveaway" element={<Layout><DiscordGiveaway /></Layout>} />
              <Route path="/contact-us" element={<Layout><Support /></Layout>} />
              <Route path="/support" element={<Layout><FAQ /></Layout>} />
              {/* Help & FAQ is /support (the footer's link, the app's); /help is the address people guess. */}
              <Route path="/help" element={<Navigate to="/support" replace />} />
              <Route path="/whats-new" element={<Layout><WhatsNew /></Layout>} />
              <Route path="/roadmap" element={<Layout><Roadmap /></Layout>} />
              <Route path="/press" element={<Layout><Press /></Layout>} />
              <Route path="/news" element={<Layout><News /></Layout>} />
              {/* After Beta 2, the old playtest link goes home (LIVE.beta2Off from Nov 15, then LIVE.launchSite). */}
              <Route path="/beta" element={LIVE.launchSite || LIVE.beta2Off ? <Navigate to="/" replace /> : <Layout><Beta /></Layout>} />
              {/* The plain reminder page answers /hello until the launch; from the launch flip its file is this app's, which goes home. */}
              <Route path="/hello" element={<Navigate to="/" replace />} />
              <Route path="/delete-account" element={<Layout><DeleteAccount /></Layout>} />
              <Route path="/admin" element={<Layout><Admin /></Layout>} />
              {GUIDES_ON.map((g) => {
                const Guide = GUIDE_PAGES[g.key].page
                return <Route key={g.key} path={g.path} element={<Layout><Guide /></Layout>} />
              })}
              <Route path="/join/e/:id" element={<Layout><JoinEvent /></Layout>} />
              {/* /join/e/ with no ID (a link cut short): the event page's "link doesn't work", not a room called E (JOIN-E-FIX-1209). */}
              <Route path="/join/e" element={<Layout><JoinEvent /></Layout>} />
              <Route path="/join/f/:token" element={<Layout><Join /></Layout>} />
              <Route path="/join/:code" element={<Layout><Join /></Layout>} />
              <Route path="/join" element={<Layout><Join /></Layout>} />
              <Route path="/profile/:username" element={<Layout><Profile /></Layout>} />
              <Route path="/agree/:token" element={<Layout><Agree /></Layout>} />
              </>)}
              {/* A page on another host goes there (OffHost); anything else is the 404 page. */}
              <Route path="*" element={<OffHost><Layout><NotFound /></Layout></OffHost>} />
            </Routes>
          </Suspense>
        </Box>
        </MotionConfig>
      </ChakraProvider>
    </HelmetProvider>
  )
}

export default App
