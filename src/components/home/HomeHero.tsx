import { useT } from '../../i18n'
import { rich } from '../../i18n/rich'
import { LIVE, STORES_OPEN, creatorShortLive } from '../../lib/legalRelease'
import { currentPlatform } from '../../lib/platform'
import { useClientValue } from '../../lib/clientValue'
import { pcVisit } from '../../lib/fromPc'
import { PLAY_URL, SIGN_IN_URL } from '../../lib/playUrl'
import DisplayHeading from '../ui/DisplayHeading'
import Eyebrow from '../ui/Eyebrow'
import IconLink from '../ui/IconLink'
import { DiscordLink, LaunchDate, LaunchReminder } from '../ui/LaunchReminder'
import StoreBadges from '../ui/StoreBadges'
import ui from '../ui/ui.module.css'
import HeroShort from './HeroShort'
import LineUp from './LineUp'
import s from './home.module.css'

const ScreenIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" d="M3 5h18v11H3zM9 20h6M12 16v4" />
  </svg>
)
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

/**
 * The first screen: what the game is in one line, the store badges, a way into a room, and the line-up. With the
 * creator's Short on (creatorShortLive), the Short stands front and centre: beside the copy on a desk, under the title on
 * a phone (the store badges right under it, then the lede), and the line-up moves below.
 */
const HomeHero = () => {
  // The browser version, on a computer once it's live (LIVE.browserLinks); phones get the stores. A visit
  // from the PC app on Steam has it as the button in the badges' place (StoreBadges).
  const showBrowser = useClientValue(() => LIVE.browserLinks && currentPlatform() === 'desktop' && !pcVisit(), false)
  const strings = useT()
  const t = strings.home.hero
  // The launch version says 2.2 is out ("SpySocial 2.2 · Out now", the Roadmap's words) and links to New in 2.2.
  const launch = LIVE.launchSite ? `${strings.roadmap.now.title} · ${strings.roadmap.now.out}` : null
  const short = creatorShortLive(LIVE)

  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={short ? `${ui.wrap} ${s.heroGrid} ${s.withShort}` : `${ui.wrap} ${s.heroGrid}`}>
        <div className={s.heroCopy}>
          <div className={s.heroHead}>
            <Eyebrow>{launch ?? t.eyebrow}</Eyebrow>
            <DisplayHeading as="h1" size={1} id="hero-title">
              {t.title}
              <span className={s.accent}>{t.titleMark}</span>
            </DisplayHeading>
          </div>
          {short && <HeroShort />}
          {/* Until the launch its bold line alone, so the date and the reminder are on a phone's first screen; How It Plays is just below. */}
          <p className={s.heroLede}>{rich(STORES_OPEN ? t.lede : (/<b>.*?<\/b>/.exec(t.lede)?.[0] ?? t.lede), { b: (c) => <strong>{c}</strong> })}</p>
          {/* Until the launch the stores hold the old version: the date and the reminder stand here instead. */}
          <div className={s.heroBadges}>
            {STORES_OPEN ? (
              <StoreBadges />
            ) : (
              <>
                <LaunchDate />
                <LaunchReminder />
                <DiscordLink />
              </>
            )}
          </div>
          <ul className={s.facts}>
            {t.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className={s.alt}>
            {showBrowser && (
              <IconLink href={PLAY_URL} icon={<ScreenIcon />}>
                {LIVE.webPlayClosed ? t.browserAccount : t.browser}
              </IconLink>
            )}
            {LIVE.webSignIn && (
              <IconLink href={SIGN_IN_URL} icon={<ArrowIcon />}>
                {t.signIn}
              </IconLink>
            )}
            <IconLink to="/#join" icon={<ArrowIcon />}>
              {t.joinCode}
            </IconLink>
          </div>
        </div>
        <LineUp />
      </div>
    </section>
  )
}

export default HomeHero
