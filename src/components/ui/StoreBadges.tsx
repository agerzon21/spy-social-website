import { FaApple } from 'react-icons/fa'
import { useT } from '../../i18n'
import { APP_STORE_URL, PLAY_STORE_URL } from '../../lib/stores'
import { openAppHref, openAppOrStore } from '../../lib/appLink'
import { useClientValue } from '../../lib/clientValue'
import { keepPc, pcVisit } from '../../lib/fromPc'
import { currentPlatform } from '../../lib/platform'
import { LIVE } from '../../lib/legalRelease'
import { PLAY_URL } from '../../lib/playUrl'
import ui from './ui.module.css'
import s from './StoreBadges.module.css'

// Google Play's four-colour mark, in its four pieces.
const PlayMark = () => (
  <svg className={`${s.icon} ${s.play}`} viewBox="0 0 512 512" aria-hidden="true" focusable="false">
    <path fill="#00A0FF" d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" />
    <path fill="#00E676" d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1z" />
    <path fill="#FFC400" d="M472.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8z" />
    <path fill="#FF3A44" d="M104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
  </svg>
)

/**
 * In the badges' place on a visit from the PC app on Steam (lib/fromPc, STEAM-LINKS-1214): Play in Your Browser, and on a
 * phone Open in SpySocial, which lands on the browser version when the app isn't there. Nothing while that is closed.
 */
const BrowserWays = ({ center }: { center: boolean }) => {
  const c = useT().common
  const platform = useClientValue(currentPlatform, 'desktop')
  if (!LIVE.browserLinks || LIVE.webPlayClosed) return null
  const web = keepPc(`${PLAY_URL}/`)
  return (
    <div className={center ? `${s.row} ${s.center}` : s.row}>
      <a className={`${ui.btn} ${ui.primary}`} href={web}>
        {c.playInBrowser}
      </a>
      {platform !== 'desktop' && (
        <a
          className={`${ui.btn} ${ui.secondary}`}
          href={openAppHref('', platform, web)}
          onClick={
            platform === 'ios'
              ? (e) => {
                  e.preventDefault()
                  openAppOrStore('', web)
                }
              : undefined
          }
        >
          {c.openInApp}
        </a>
      )}
    </div>
  )
}

/**
 * The two store badges; they open the stores in a new tab. The small lines are each store's own badge wording in the
 * page's language (over the name, or under it where the store's badge has it there; Apple has no Arabic, Hindi or
 * Bengali badge, so those keep its English one); the badges stay left to right (icon, then words) in Arabic too, as the stores draw them.
 * Their accessible name is the words they show (no aria-label: a label that differs from the visible words fails
 * Lighthouse's label-in-name check and voice control).
 */
const StoreBadges = ({ center = false }: { center?: boolean }) => {
  const t = useT().badges
  const pc = useClientValue(pcVisit, false)
  if (pc) return <BrowserWays center={center} />
  return (
    <div className={center ? `${s.row} ${s.center}` : s.row}>
      <a className={s.badge} href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" dir="ltr">
        <FaApple className={s.icon} aria-hidden focusable={false} />
        <span className={s.text}>
          {t.appStoreSmall && <span className={s.small} dir="auto">{t.appStoreSmall}</span>}
          <span className={s.large}>{t.appStoreName}</span>
          {t.appStoreAfter && <span className={s.small} dir="auto">{t.appStoreAfter}</span>}
        </span>
      </a>
      <a className={s.badge} href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" dir="ltr">
        <PlayMark />
        <span className={s.text}>
          {t.playSmall && <span className={`${s.small} ${s.caps}`} dir="auto">{t.playSmall}</span>}
          <span className={s.large}>{t.playName}</span>
          {t.playAfter && <span className={s.small} dir="auto">{t.playAfter}</span>}
        </span>
      </a>
    </div>
  )
}

export default StoreBadges
