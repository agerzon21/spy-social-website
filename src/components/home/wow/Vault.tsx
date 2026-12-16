import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { useLang, useT } from '../../../i18n'
import SiteLink from '../../SiteLink'
import { ITEMS, RARITY, type Rarity, type VaultItem } from './vault.items'
import { homeTable } from './homeStrings'
import s from './vault.module.css'
import { useInView, useReveal } from './useReveal'
import w from './wow.module.css'

const ART = import.meta.glob<string>('../../../assets/home/wow/vault/*.webp', { eager: true, query: '?url', import: 'default' })
const art = (code: string) => ART[`../../../assets/home/wow/vault/${code}.webp`]

/** What the agent tries on, in turn: the Archive's own pictures of one agent in each (public/archive/worn). */
const LOOKS = ['hat_nom_de_plume', 'glasses_incognito', 'accessory_spy_cat', 'outfit_diplomatic_immunity', 'accessory_midnight_star']
const LOOK_MS = 2600

/** The row's own pace, in px per second. */
const PACE = 34

const GEM: Partial<Record<Rarity, string>> = { uncommon: '#2f8f57', rare: '#2a5cd4', epic: '#7a3fc7', mythic: '#c2185b', legendary: 'url(#vault-gold)' }

const Gem = ({ rarity }: { rarity: Rarity }) =>
  GEM[rarity] ? (
    <svg className={s.gem} viewBox="0 0 20 18" aria-hidden="true">
      <path d="M5 1.5 L15 1.5 L19 6.5 L10 17 L1 6.5 Z" fill={GEM[rarity]} />
      <path d="M5 1.5 L7.5 6.5 L1 6.5 Z M10 1.5 L12.5 6.5 L7.5 6.5 Z" fill="#fff" opacity=".42" />
      <path d="M1 6.5 L19 6.5 M5 1.5 L7.5 6.5 L10 1.5 L12.5 6.5 L15 1.5 M7.5 6.5 L10 17 L12.5 6.5" fill="none" stroke="#0a0a0a" strokeWidth="1.1" strokeLinejoin="round" opacity=".55" />
      <path d="M5 1.5 L15 1.5 L19 6.5 L10 17 L1 6.5 Z" fill="none" stroke="#0a0a0a" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ) : null

/** The game's item card: its edge, its ground and its light say the rarity, and so does the word under the name. */
const Card = ({ item }: { item: VaultItem }) => {
  const { lang, language } = useLang()
  return (
    <div className={s.card} data-rarity={item.rarity} data-code={item.code} dir={language.rtl ? 'rtl' : undefined}>
      <div className={s.window}>
        <div className={s.fill}>
          {item.rarity === 'legendary' && <i className={s.spin} />}
          {(item.rarity === 'mythic' || item.rarity === 'epic') && <i className={s.sheen} />}
        </div>
        <img className={s.art} src={art(item.code)} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" draggable={false} />
        <Gem rarity={item.rarity} />
      </div>
      <div className={s.plate}>
        <span className={s.itemName}>{item.names[lang]}</span>
        <span className={s.rarity}>{RARITY[lang][item.rarity]}</span>
      </div>
    </div>
  )
}

/**
 * The row: without JavaScript and with reduced motion a plain row to scroll. Otherwise it drifts by itself, stops under
 * a mouse or after a tap, and follows a finger; the list is there twice, so it never ends.
 */
const Row = ({ onTouch }: { onTouch: (code: string) => void }) => {
  const { lang } = useLang()
  const t = homeTable(lang).vault
  const view = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  const [seen, setSeen] = useState(false)
  const m = useRef({ x: 0, v: -PACE, hold: false, stop: false, drag: null as null | { id: number; from: number; last: number; at: number; far: boolean } })

  useEffect(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)')
    const read = () => setLive(!q.matches && typeof IntersectionObserver !== 'undefined')
    read()
    q.addEventListener('change', read)
    return () => q.removeEventListener('change', read)
  }, [])

  useEffect(() => {
    const el = view.current
    const row = track.current
    if (!live || !el || !row) return
    el.scrollLeft = 0
    let frame = 0
    let last = 0
    let loop = 0
    const measure = () => void (loop = row.scrollWidth / 2)
    const size = new ResizeObserver(measure)
    size.observe(row)
    measure()
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const dt = last ? Math.min(now - last, 50) / 1000 : 0
      last = now
      const a = m.current
      if (!a.drag) {
        // Back to its own pace (or to a stop) after a swipe.
        const want = a.hold || a.stop ? 0 : -PACE
        a.v += (want - a.v) * Math.min(1, dt * 3.2)
        a.x += a.v * dt
      }
      if (loop) a.x = ((a.x % loop) - loop) % loop
      row.style.transform = `translate3d(${a.x}px, 0, 0)`
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      last = 0
      setSeen(e.isIntersecting)
      if (e.isIntersecting) frame = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      size.disconnect()
      row.style.transform = ''
    }
  }, [live])

  const codeAt = (e: PointerEvent) => (e.target as Element).closest<HTMLElement>('[data-code]')

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (!live || e.button) return
    m.current.drag = { id: e.pointerId, from: e.clientX, last: e.clientX, at: e.timeStamp, far: false }
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const a = m.current
    const d = a.drag
    if (d && d.id === e.pointerId) {
      if (!d.far && Math.abs(e.clientX - d.from) > 6) {
        d.far = true
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      if (d.far) {
        const step = e.clientX - d.last
        a.x += step
        const v = a.v * 0.6 + (step / Math.max(8, e.timeStamp - d.at)) * 1000 * 0.4
        a.v = Math.max(-1800, Math.min(1800, v))
        d.last = e.clientX
        d.at = e.timeStamp
      }
      return
    }
    // The card under a mouse leans toward it.
    if (e.pointerType !== 'mouse') return
    const card = codeAt(e)
    if (!card) return
    const box = card.parentElement!.getBoundingClientRect()
    card.style.setProperty('--ry', `${(((e.clientX - box.left) / box.width - 0.5) * 22).toFixed(1)}deg`)
    card.style.setProperty('--rx', `${((0.5 - (e.clientY - box.top) / box.height) * 16).toFixed(1)}deg`)
  }
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const a = m.current
    const d = a.drag
    a.drag = null
    if (!d || d.far || e.type === 'pointercancel') return
    if (e.pointerType !== 'mouse') a.stop = !a.stop
    const card = codeAt(e)
    if (card) onTouch(card.dataset.code!)
  }
  const over = (e: PointerEvent<HTMLDivElement>) => {
    const card = e.pointerType === 'mouse' && !m.current.drag && codeAt(e)
    if (card) onTouch(card.dataset.code!)
  }

  return (
    <div
      ref={view}
      className={s.row}
      data-live={live ? '' : undefined}
      data-seen={seen ? '' : undefined}
      dir="ltr"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerOver={over}
      onPointerEnter={(e) => void (e.pointerType === 'mouse' && (m.current.hold = true))}
      onPointerLeave={(e) => void (e.pointerType === 'mouse' && (m.current.hold = false))}
    >
      <div ref={track} className={s.track}>
        {(live ? [0, 1] : [0]).map((copy) => (
          <ul key={copy} className={s.items} aria-label={copy ? undefined : t.list} aria-hidden={copy ? true : undefined}>
            {ITEMS.map((item) => (
              <li key={item.code}>
                <Card item={item} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

/** Dress the part: one agent trying things on, and the collection drifting past in front. */
const Vault = () => {
  const { lang } = useLang()
  const t = homeTable(lang).vault
  const archive = useT().header.siteMenu.archive
  const ref = useReveal<HTMLElement>(`.${w.reveal}`)
  const [stand, seen] = useInView<HTMLButtonElement>(0.2, false)
  const [look, setLook] = useState(0)
  // Once the visitor picks a look, the agent stops changing by itself.
  const [mine, setMine] = useState(false)

  useEffect(() => {
    if (!seen || mine || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => !document.hidden && setLook((l) => (l + 1) % LOOKS.length), LOOK_MS)
    return () => clearInterval(id)
  }, [seen, mine])

  const wear = (code: string) => {
    const i = LOOKS.indexOf(code)
    if (i < 0) return
    setMine(true)
    setLook(i)
  }
  const worn = ITEMS.find((i) => i.code === LOOKS[look])!.names[lang]

  return (
    <section ref={ref} className={`${w.section} ${w.deep} ${s.section}`} aria-labelledby="vault-title">
      <svg width="0" height="0" className={s.defs} aria-hidden="true">
        <linearGradient id="vault-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6e4500" />
          <stop offset=".32" stopColor="#cf9112" />
          <stop offset=".5" stopColor="#fff3b0" />
          <stop offset=".7" stopColor="#e0a526" />
          <stop offset="1" stopColor="#7a4e00" />
        </linearGradient>
      </svg>
      <div className={`${w.wide} ${s.top}`}>
        <div className={s.words}>
          <h2 id="vault-title" className={`${w.title} ${w.reveal}`}>
            {t.title}
            {lang === 'zh-Hans' ? '' : ' '}
            <span className={w.mark}>{t.mark}</span>
          </h2>
          <p className={`${w.lede} ${w.reveal}`}>{t.line}</p>
          <SiteLink to="/archive" className={s.link}>
            {archive}
          </SiteLink>
        </div>
        <button
          ref={stand}
          type="button"
          className={s.agent}
          aria-label={t.agent}
          onClick={() => {
            setMine(true)
            setLook((l) => (l + 1) % LOOKS.length)
          }}
        >
          {LOOKS.map((code, i) => (
            <img key={code} src={`/archive/worn/l-${code}-m.webp`} alt="" width="480" height="480" loading="lazy" decoding="async" data-on={i === look ? '' : undefined} />
          ))}
        </button>
        <span className={s.sr} aria-live="polite">
          {mine ? t.wearing(worn) : ''}
        </span>
      </div>
      <Row onTouch={wear} />
    </section>
  )
}

export default Vault
