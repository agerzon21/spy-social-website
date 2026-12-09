import { useState } from 'react'
import { FaDiscord } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import poster from '../../assets/screenshots/spy-sketch.webp'
import { useLang, useT } from '../../i18n'
import { rich } from '../../i18n/rich'
import { useClientValue } from '../../lib/clientValue'
import { LIVE } from '../../lib/legalRelease'
import { useOpeningNightAhead } from '../../lib/openingNight'
import { DISCORD_URL } from '../../lib/social'
import ui from '../ui/ui.module.css'
import s from './home.module.css'

/**
 * What stands under the hero's Short (owner pick, Dec 9, 2026). A: the Short and its credit only. B: also one compact
 * Opening Night line (Eastern time, plus the visitor's own times) and a Join our Discord button; the line leaves by
 * itself once Saturday's hour is over (3 PM ET, ONIGHT_END).
 */
export const HERO_SHORT_VARIANT: 'A' | 'B' = 'B'

/** Opening Night: Fri Dec 11, 2026, 8-9 PM ET and Sat Dec 12, 2-3 PM ET (EST, UTC-5), one hour each (the news entry 'opening-night'). The line leaves at lib/openingNight's ONIGHT_END. */
const ONIGHT_FRI = Date.UTC(2026, 11, 12, 1, 0)
const ONIGHT_SAT = Date.UTC(2026, 11, 12, 19, 0)
const HOUR = 60 * 60 * 1000

/** "Sat 2 AM", "сб, 02:00": a moment in the visitor's own zone, in the page's language. */
const atFormat = (ms: number, lang: string, timeZone: string): Intl.DateTimeFormat => {
  // A 24-hour language ("20:00") needs the minutes; a 12-hour one reads "8 PM".
  const clock24 = !new Intl.DateTimeFormat(lang, { hour: 'numeric' }).formatToParts(ms).some((p) => p.type === 'dayPeriod')
  const half = new Date(ms).getMinutes() !== 0 // India, Newfoundland, Nepal...
  return new Intl.DateTimeFormat(lang, { weekday: 'short', hour: 'numeric', ...(clock24 || half ? { minute: '2-digit' } : {}), timeZone })
}
// One time never breaks across lines ("Sat 11 AM", not "Sat 11 / AM").
const nb = (text: string) => text.replace(/\s/g, '\u00a0')
const at = (ms: number, lang: string, timeZone: string): string => nb(atFormat(ms, lang, timeZone).format(ms))
/** The night's hour in the visitor's zone ("Fri 5 – 6 PM", "сб, 04:00–05:00"); its start alone where formatRange is missing. */
const hourAt = (ms: number, lang: string, timeZone: string): string => {
  // formatRange is ES2021 (this build's TypeScript lib predates it).
  const f = atFormat(ms, lang, timeZone) as Intl.DateTimeFormat & { formatRange?: (start: number, end: number) => string }
  return nb(typeof f.formatRange === 'function' ? f.formatRange(ms, ms + HOUR) : f.format(ms))
}

/** The visitor's own two times, or null when they're on Eastern time (or the browser can't tell). One string, so it's stable for useClientValue. */
const localTimes = (lang: string, line: (fri: string, sat: string) => string): string | null => {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (!zone) return null
    const same = [ONIGHT_FRI, ONIGHT_SAT].every((ms) => at(ms, lang, zone) === at(ms, lang, 'America/New_York'))
    return same ? null : line(hourAt(ONIGHT_FRI, lang, zone), hourAt(ONIGHT_SAT, lang, zone))
  } catch {
    return null
  }
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M8 5v14l11-7z" />
  </svg>
)

/** Variant B's line: Opening Night's days in Eastern time, the visitor's own times, and the Discord button. */
const OpeningNight = () => {
  const strings = useT()
  const t = strings.home.heroShort
  const { lang } = useLang()
  const upcoming = useOpeningNightAhead()
  const yours = useClientValue(() => localTimes(lang, t.yourTime), null)
  if (!upcoming) return null
  return (
    <div className={s.onight}>
      <p className={s.onightLine}>
        <Link to="/news#opening-night" className={s.onightLink}>
          <strong>{t.openingNight}:</strong> {t.when}
        </Link>
      </p>
      {yours && <p className={s.onightYours}>{yours}</p>}
      <a className={`${ui.btn} ${ui.secondary} ${s.onightDiscord}`} href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
        <FaDiscord aria-hidden focusable={false} />
        {strings.beta.discord}
      </a>
    </div>
  )
}

/**
 * The creator's Short, front and centre in the home hero (shown while creatorShortLive(LIVE)): our own poster stands
 * in for YouTube's privacy-enhanced player, so nothing loads from YouTube (no cookies, no request) until the visitor
 * presses play. Beside it the title, the credit linking to the creator's channel and the privacy note.
 */
const HeroShort = () => {
  const t = useT().home.creatorShort
  const { youtubeId, creator, channelUrl } = LIVE.creatorShort
  const [playing, setPlaying] = useState(false)

  return (
    <div className={s.heroShort}>
      <div className={s.shortUnit}>
        <div className={s.shortFrame}>
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&playsinline=1&rel=0`}
              title={t.title(creator)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button type="button" className={s.shortPoster} onClick={() => setPlaying(true)} aria-label={t.play(creator)}>
              <img src={poster} alt="" width={660} height={1428} decoding="async" />
              <span className={s.shortPlay}>
                <PlayIcon />
              </span>
            </button>
          )}
        </div>
        <div className={s.shortSide}>
          <p className={s.shortKicker}>{t.eyebrow}</p>
          <p className={s.shortTitle}>{t.title(creator)}</p>
          <p className={s.shortCredit}>
            {rich(t.credit(creator), {
              link: (c) => (
                <a href={channelUrl} target="_blank" rel="noopener noreferrer">
                  {c}
                </a>
              ),
            })}
          </p>
          <p className={s.shortNote}>{rich(t.consent, { link: (c) => <Link to="/privacy">{c}</Link> })}</p>
        </div>
      </div>
      {HERO_SHORT_VARIANT === 'B' && <OpeningNight />}
    </div>
  )
}

export default HeroShort
