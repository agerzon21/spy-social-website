import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { FaDiscord } from 'react-icons/fa6'
import spy from '../../../assets/home/agents/f-spy.svg'
import { useLang, useT, type LangCode } from '../../../i18n'
import { LIVE, STORES_OPEN } from '../../../lib/legalRelease'
import { DISCORD_URL, PRESS_EMAIL } from '../../../lib/social'
import ActionLink from '../../ui/ActionLink'
import { LaunchReminder } from '../../ui/LaunchReminder'
import StoreBadges from '../../ui/StoreBadges'
import { homeTable } from './homeStrings'
import wow from './wow.module.css'
import s from './finale.module.css'

/** Rough ems per letter of the face that draws a language's capitals: the size until the real width is measured. */
const perLetter = (lang: LangCode) => (lang === 'zh-Hans' ? 1.02 : lang === 'ru' ? 0.56 : ['hi', 'bn', 'ar'].includes(lang) ? 0.56 : 0.46)
/** The room the spy needs at the end of the first sentence, in ems. */
const SPY = 0.95

/**
 * The last word (home-wow-1215): the hero's line again and its answer, as wide as the screen, the spy standing on it
 * under one light; then the stores (until the launch, the reminder), the Discord and the press address. It ends on the
 * footer's own ground, so the page runs into the footer without a line (shell.module.css reads data-into-footer).
 */
const Finale = () => {
  const { lang } = useLang()
  const site = useT()
  const t = homeTable(lang).finale
  const { title } = t
  const c = site.launch.community
  const heading = useRef<HTMLHeadingElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  // Dark only while the section is still below the screen; without JavaScript, or with less motion, the light is on.
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const el = stage.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < innerHeight) return
    setDark(true)
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setDark(false)
      io.disconnect()
    }, { rootMargin: '0px 0px -45% 0px' } /* its top has passed the screen's middle, however tall the screen */)
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Width in ems: of the widest piece (a phone sets one piece to a line) and of the widest sentence (a computer).
  const k = perLetter(lang)
  const widest = (measure: (text: string) => number) => {
    const sentences = title.map((pieces) => measure(pieces.join(' ')))
    const pieces = title.flat().map(measure)
    const last = pieces.length - 1
    return {
      phone: Math.max(...pieces.map((w, i) => (i === last ? w : i === 0 ? w : w + SPY))),
      desk: Math.max(sentences[0] + SPY, ...sentences.slice(1)),
    }
  }
  const [fit, setFit] = useState<{ phone: number; desk: number } | null>(null)
  useEffect(() => {
    const el = heading.current
    const pen = document.createElement('canvas').getContext('2d')
    if (!el || !pen) return
    let on = true
    const read = () => {
      if (!on) return
      const css = getComputedStyle(el)
      pen.font = `${css.fontWeight} 100px ${css.fontFamily}`
      const upper = css.textTransform === 'uppercase'
      setFit(widest((text) => pen.measureText(upper ? text.toLocaleUpperCase(lang) : text).width / 100))
    }
    read()
    document.fonts?.ready.then(read)
    return () => {
      on = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])
  const em = fit ?? widest((text) => text.length * k)

  return (
    <section className={s.section} aria-labelledby="final-title" data-into-footer="">
      <div ref={stage} className={s.stage} data-dark={dark ? '' : undefined} style={{ '--em-phone': em.phone, '--em-desk': em.desk } as CSSProperties}>
        <div className={s.poster}>
          <div className={s.light} aria-hidden="true" />
          <h2 id="final-title" ref={heading} className={s.title}>
            {title.map((pieces, i) => (
              <span key={pieces.join()} className={i === 0 ? s.first : s.last}>
                {pieces.map((piece, j) => (
                  <span key={piece} className={s.piece}>
                    {(j > 0 || i > 0) && lang !== 'zh-Hans' ? ' ' : ''}
                    {piece}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <img className={s.spy} src={spy} alt="" width={512} height={818} loading="lazy" decoding="async" />
        </div>
      </div>
      <div className={`${wow.wide} ${s.foot}`}>
        <div className={s.get}>
          {STORES_OPEN ? <StoreBadges /> : <LaunchReminder />}
          <ActionLink href={DISCORD_URL} newTab tone="secondary" className={s.discord}>
            <FaDiscord aria-hidden focusable={false} />
            {c.discord}
          </ActionLink>
        </div>
        <div className={s.small}>
          <p>
            <strong>{site.home.final.text}</strong>
            {LIVE.purchases ? ` ${site.home.final.purchases}` : ''}
          </p>
          <p>
            {c.pressTitle}
            {lang === 'fr' ? '\u00a0' : ''}:{' '}
            <a href={`mailto:${PRESS_EMAIL}?subject=Press`} dir="ltr">
              {PRESS_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Finale
