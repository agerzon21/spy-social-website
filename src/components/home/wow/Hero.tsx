import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import cyan from '../../../assets/home/wow/f-cyan.svg'
import orange from '../../../assets/home/agents/f-orange.svg'
import fedora from '../../../assets/home/agents/f-spy.svg'
import lime from '../../../assets/home/agents/f-lime.svg'
import lilac from '../../../assets/home/agents/f-lilac.svg'
import { useLang, useT } from '../../../i18n'
import { LIVE, STORES_OPEN } from '../../../lib/legalRelease'
import { currentPlatform } from '../../../lib/platform'
import { useClientValue } from '../../../lib/clientValue'
import { PLAY_URL, SIGN_IN_URL } from '../../../lib/playUrl'
import Link from '../../SiteLink'
import { DiscordLink, LaunchDate, LaunchReminder } from '../../ui/LaunchReminder'
import StoreBadges from '../../ui/StoreBadges'
import { homeTable } from './homeStrings'
import { titleFit } from './titleFit'
import s from './hero.module.css'

// Five Noir agents on the poster. The one in the trench coat, fedora and shades looks like the spy; the spy is the quiet
// one at the end. Tapping a suspect stamps a verdict and says it out loud for screen readers.
const SUSPECTS = [
  { src: cyan, spy: false },
  { src: orange, spy: false },
  { src: fedora, spy: false },
  { src: lime, spy: false },
  { src: lilac, spy: true },
]
/** The light's rounds until somebody touches the poster: it never stops on the real spy for long. */
const PATROL = [2, 0, 3, 1, 4, 2]
const PATROL_MS = 2600

/**
 * The Easter egg (owner 2026-10-17): accuse the real spy on the very first try and the page shows SPOTTED, a reward
 * code the app takes in Settings > Enter a Code (the app's migration 20261031900000_creator_codes: the secret title
 * "Sharp Eye", once per account). One code for everyone; the owner accepts it will leak (a reload gives another try).
 */
const EGG_CODE = 'SPOTTED'

/**
 * The first screen, a film poster (home-wow-1215): the title as wide as the screen, the five suspects standing in front
 * of it against the height wall, one light. The light walks from suspect to suspect until the visitor takes over: on a
 * computer it follows the pointer, on a phone a tap sends it.
 */
const Hero = () => {
  const { lang } = useLang()
  const site = useT()
  const t = homeTable(lang).hero
  const h = site.home.hero
  const l = site.home.lineup
  // The browser version, on a computer once it's live (LIVE.browserLinks); phones get the stores.
  const showBrowser = useClientValue(() => LIVE.browserLinks && currentPlatform() === 'desktop', false)

  const stage = useRef<HTMLDivElement>(null)
  const [lit, setLit] = useState(2)
  const [taken, setTaken] = useState(false)
  const [shown, setShown] = useState<Set<number>>(() => new Set())
  const [said, setSaid] = useState('')
  const [egg, setEgg] = useState(false)
  const fit = useMemo(() => titleFit(lang, h.title, h.titleMark), [lang, h.title, h.titleMark])

  // The patrol: only while the poster is on screen, the tab is open and nobody has touched it.
  useEffect(() => {
    const el = stage.current
    if (taken || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let step = 0
    let seen = true
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting })
    io.observe(el)
    const id = setInterval(() => {
      if (!seen || document.hidden) return
      step = (step + 1) % PATROL.length
      setLit(PATROL[step])
    }, PATROL_MS)
    return () => {
      clearInterval(id)
      io.disconnect()
    }
  }, [taken])

  const accuse = (i: number) => {
    if (shown.size === 0 && SUSPECTS[i].spy) setEgg(true)
    setTaken(true)
    setLit(i)
    setShown((prev) => new Set(prev).add(i))
    setSaid(SUSPECTS[i].spy ? l.wasSpy(i + 1) : l.isLocal(i + 1))
  }
  const look = (i: number) => {
    setTaken(true)
    setLit(i)
  }

  return (
    <section className={s.hero} aria-labelledby="hero-title" style={{ '--em': fit.whole } as CSSProperties}>
      <div className={s.wall} aria-hidden="true" />
      <div className={s.poster}>
        {/* The light sits behind the title and the suspects, on the same floor as them. */}
        <div className={s.light} style={{ '--lit': lit } as CSSProperties} aria-hidden="true">
          <div className={s.beam}>
            <i />
          </div>
        </div>
        <h1 className={s.title} id="hero-title">
          {fit.lines.map((line, i) => (
            <span key={line.text} className={s.line} style={{ '--em-line': line.em } as CSSProperties}>
              <span className={s.lineIn} style={{ '--i': i } as CSSProperties}>
                {line.text}
                {i === fit.lines.length - 1 ? <span className={s.mark}>{h.titleMark}</span> : ' '}
              </span>
            </span>
          ))}
        </h1>

        <div className={s.stage} ref={stage} role="group" aria-label={l.group}>
          <div className={s.suspects}>
            {SUSPECTS.map((x, i) => (
              <button
                key={x.src}
                type="button"
                className={[s.suspect, lit === i ? s.lit : '', shown.has(i) ? s.shown : ''].filter(Boolean).join(' ')}
                style={{ '--i': i } as CSSProperties}
                aria-label={l.accuse(i + 1)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && look(i)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && look(i)}
                onClick={() => accuse(i)}
              >
                {/* Only this strip takes the tap: the pictures' empty sides lie over the neighbours. */}
                <span className={s.hit} />
                <img src={x.src} alt="" width={512} height={818} fetchPriority={i === 2 ? 'high' : undefined} />
                <span className={`${s.verdict} ${x.spy ? s.spy : s.local}`} aria-hidden="true">
                  {x.spy ? l.stampSpy : l.stampLocal}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className={s.copy}>
          <p className={s.hint}>
            <span className={said ? s.gone : undefined}>{t.hint}</span>
            <span className={s.said} aria-live="polite">
              {said}
            </span>
          </p>
          <p className={s.what}>
            <strong>{t.what}</strong> {t.how}
          </p>
          <div className={s.badges}>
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
            <Link to="/#join">{h.joinCode}</Link>
            {showBrowser && <a href={PLAY_URL}>{LIVE.webPlayClosed ? h.browserAccount : h.browser}</a>}
            {LIVE.webSignIn && <a href={SIGN_IN_URL}>{h.signIn}</a>}
          </div>
        </div>

        {/* Over the suspects' feet, so finding it moves nothing. */}
        {egg ? (
          <p className={s.egg} role="status">
            <strong>{l.eggFound}</strong> {l.eggWhere}{' '}
            <span className={s.eggCode} translate="no">
              {EGG_CODE}
            </span>
          </p>
        ) : null}
      </div>
    </section>
  )
}

export default Hero
