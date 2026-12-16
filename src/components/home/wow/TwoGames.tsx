import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import blue from '../../../assets/home/agents/b-blue.svg'
import coral from '../../../assets/home/agents/b-coral.svg'
import lilac from '../../../assets/home/agents/b-lilac.svg'
import teal from '../../../assets/home/agents/b-teal.svg'
import cardBack from '../../../assets/home/wow/dealtIn-back.svg'
import medallion from '../../../assets/home/wow/dealtIn-medallion.svg'
import coffeeShop from '../../../assets/home/wow/games/coffee-shop.webp'
import { useLang, useT } from '../../../i18n'
import { SPY, TURNS, VIEW, type AgentKey } from './sketchDrawing'
import { homeTable } from './homeStrings'
import s from './twoGames.module.css'
import { useReveal } from './useReveal'
import w from './wow.module.css'

const FACE: Record<AgentKey, string> = { coral, teal, lilac, blue }
const NAME = { coral: 'Coral', teal: 'Teal', lilac: 'Lilac', blue: 'Blue' } as const

/** The pause between two turns, and the pen's lift between two strokes of one turn (ms). */
const PASS = 420
const LIFT = 110

type Phase = 'done' | 'wait' | 'draw'

const stopMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Calls `start` once, when `ref` first shows; `wait` runs first, at once, if the page may animate. */
const useOnArrival = (ref: React.RefObject<Element>, threshold: number, wait: () => void, start: () => void) => {
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined' || stopMotion()) return
    wait()
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        start()
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
    // Once per page: the callbacks only set state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/**
 * Spy Sketch: the board draws itself, four agents one after another, a pencil with the agent's name on each stroke;
 * then the visitor names the spy (a card, or the stroke itself) and the word comes out. Without JavaScript and with
 * reduced motion the drawing is simply finished.
 */
const Sketch = () => {
  const { lang } = useLang()
  const t = homeTable(lang).twoGames.sketch
  const site = useT().home
  const name = (k: AgentKey) => site.who.agents[NAME[k]]
  const plain = (k: AgentKey) => name(k).replace(/­/g, '')

  const board = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const pencil = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>('done')
  const [run, setRun] = useState(0)
  const [active, setActive] = useState<AgentKey | null>(null)
  const [pick, setPick] = useState<AgentKey | null>(null)

  useOnArrival(
    board,
    0.55,
    () => setPhase('wait'),
    () => setPhase((p) => (p === 'wait' ? 'draw' : p)),
  )

  // The drawing itself: one clock, the strokes' dashes and the pencil written straight to the page.
  useEffect(() => {
    const root = svg.current
    const pen = pencil.current
    if (phase !== 'draw' || !root || !pen) return
    const plan: { key: AgentKey; path: SVGPathElement; length: number; from: number; to: number }[] = []
    let at = 300
    for (const turn of TURNS) {
      const paths = [...root.querySelectorAll<SVGPathElement>(`[data-agent="${turn.key}"] path[data-ink]`)]
      const lengths = paths.map((p) => p.getTotalLength())
      const total = lengths.reduce((a, b) => a + b, 0)
      const pace = (turn.ms - LIFT * (paths.length - 1)) / total
      paths.forEach((path, i) => {
        const ms = lengths[i] * pace
        plan.push({ key: turn.key, path, length: lengths[i], from: at, to: at + ms })
        path.style.strokeDasharray = `${lengths[i]} ${lengths[i] + 20}`
        path.style.strokeDashoffset = `${lengths[i]}`
        path.style.visibility = 'hidden'
        at += ms + LIFT
      })
      at += PASS
    }
    const end = at - PASS + 260
    const tag = pen.firstElementChild as HTMLElement
    let clock = 0
    let last = 0
    let seen = true
    let shown: AgentKey | null = null
    let frame = 0
    const io = new IntersectionObserver(([e]) => void (seen = e.isIntersecting))
    io.observe(root)

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const step = last ? Math.min(now - last, 50) : 0
      last = now
      if (!seen) return
      clock += step
      let held: (typeof plan)[number] | null = null
      for (const stroke of plan) {
        if (clock < stroke.from) {
          // Between strokes the pencil waits where the next one starts.
          if (!held || clock > held.to) held = held && clock < stroke.from - LIFT ? held : stroke
          break
        }
        held = stroke
        if (stroke.path.style.visibility) stroke.path.style.visibility = ''
        const k = Math.min(1, (clock - stroke.from) / (stroke.to - stroke.from))
        stroke.path.style.strokeDashoffset = `${stroke.length * (1 - k)}`
      }
      if (held) {
        const k = Math.max(0, Math.min(1, (clock - held.from) / (held.to - held.from)))
        const p = held.path.getPointAtLength(held.length * k)
        const box = root.clientWidth
        const scale = box / VIEW.w
        const x = (p.x - VIEW.x) * scale
        const y = (p.y - VIEW.y) * scale
        pen.style.transform = `translate(${x}px, ${y}px)`
        // The name stays on the paper: it slides back along the pencil near the board's end.
        tag.style.transform = `translateX(${Math.min(0, box - 8 - (x + 16 + tag.offsetWidth))}px)`
        if (held.key !== shown) setActive((shown = held.key))
      }
      if (clock >= end) {
        cancelAnimationFrame(frame)
        setPhase('done')
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      setActive(null)
      for (const { path } of plan) {
        path.style.strokeDasharray = path.style.strokeDashoffset = path.style.visibility = ''
      }
    }
  }, [phase, run])

  const accuse = (k: AgentKey) => {
    if (pick) return
    setPhase('done')
    setPick(k)
  }
  const again = () => {
    if (phase !== 'done') return
    setPick(null)
    if (stopMotion()) return
    setPhase('draw')
    setRun((r) => r + 1)
  }

  const turn = active && TURNS.find((x) => x.key === active)
  return (
    <article className={`${s.panel} ${s.sketch}`} data-phase={phase} data-told={pick ? '' : undefined}>
      <div className={s.inner}>
        <header className={s.head}>
          <h3 className={s.name}>{site.how.sketch.name}</h3>
          <p className={s.line}>{t.line}</p>
        </header>

        <div className={s.moment}>
          <div className={s.board} ref={board} dir="ltr">
            <svg
              ref={svg}
              viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
              role="img"
              aria-label={t.alt({ coral: plain('coral'), teal: plain('teal'), lilac: plain('lilac'), blue: plain('blue') })}
            >
              {TURNS.map((x) => (
                <g key={x.key} data-agent={x.key} data-spy={x.key === SPY ? '' : undefined} className={s.strokes} style={{ '--ink': x.ink } as CSSProperties} onClick={() => accuse(x.key)}>
                  {x.strokes.map((d) => (
                    <path key={`hit-${d}`} d={d} className={s.hit} />
                  ))}
                  {x.strokes.map((d) => (
                    <path key={d} d={d} data-ink="" className={s.ink} />
                  ))}
                </g>
              ))}
            </svg>
            <div ref={pencil} className={s.pencil} style={{ '--ink': turn ? turn.ink : undefined } as CSSProperties} data-on={phase === 'draw' && active ? '' : undefined} aria-hidden="true">
              <span className={s.tag}>{active ? plain(active) : ''}</span>
              <svg viewBox="0 0 30 30" className={s.pen}>
                <path d="M1 29 L5 18 L21 2 Q23 0 25 2 L28 5 Q30 7 28 9 L12 25 Z" fill="var(--ink)" stroke="#0a0a0a" strokeWidth="2" strokeLinejoin="round" />
                <path d="M1 29 L5 18 L12 25 Z" fill="#fefaea" stroke="#0a0a0a" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </div>
            <span className={s.word} aria-hidden="true">
              {t.word}
            </span>
            <button type="button" className={s.again} onClick={again} data-off={phase === 'done' ? undefined : ''} aria-disabled={phase !== 'done' ? true : undefined} aria-label={t.again} title={t.again}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M16.5 10a6.5 6.5 0 1 1-2-4.7M16.8 2v4h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className={s.verdict}>
            <p className={s.ask} aria-hidden={pick ? true : undefined}>
              {t.ask}
            </p>
            <div className={s.told} aria-live="polite">
              {pick && (
                <p>
                  <strong>{pick === SPY ? t.right : t.wrong(plain(pick))}</strong> {t.truth(plain(SPY))}
                </p>
              )}
            </div>
          </div>

          <ul className={s.agents}>
            {TURNS.map((x) => (
              <li key={x.key}>
                <button
                  type="button"
                  className={s.agent}
                  style={{ '--ink': x.ink } as CSSProperties}
                  data-active={active === x.key ? '' : undefined}
                  data-pick={pick === x.key ? '' : undefined}
                  data-spy={pick && x.key === SPY ? '' : undefined}
                  aria-disabled={pick ? true : undefined}
                  onClick={() => accuse(x.key)}
                >
                  <img src={FACE[x.key]} alt="" width="200" height="200" loading="lazy" decoding="async" />
                  <span className={s.who}>{name(x.key)}</span>
                  {pick && x.key === SPY && <span className={s.badge}>{t.spy}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

/** The face-down card: hold a mouse over it, or tap it, or press Enter, and the place shows. */
const PeekCard = ({ shown }: { shown: boolean }) => {
  const { lang } = useLang()
  const t = homeTable(lang).twoGames.talk
  const [peeked, setOpen] = useState(false)
  const open = peeked || shown
  // A mouse peeks by hovering, so its click must not turn the card back.
  const mouse = useRef(false)
  const hover = (on: boolean) => (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    mouse.current = on
    setOpen(on)
  }
  return (
    <div className={s.cardSpot}>
      <button type="button" className={s.card} aria-pressed={open} aria-label={t.peekLabel} onPointerEnter={hover(true)} onPointerLeave={hover(false)} onClick={() => setOpen((o) => (mouse.current ? true : !o))}>
        <span className={s.flip} data-open={open ? '' : undefined}>
          <span className={s.back} style={{ backgroundImage: `url("${cardBack}")` }}>
            <img src={medallion} alt="" width="209" height="209" loading="lazy" decoding="async" />
            <span className={s.peek}>{t.peek}</span>
          </span>
          <span className={s.front}>
            <img src={coffeeShop} alt="" width="560" height="552" loading="lazy" decoding="async" />
            <span className={s.place}>{t.place}</span>
          </span>
        </span>
      </button>
      <span className={s.sr} aria-live="polite">
        {peeked && !shown ? t.placeIs : ''}
      </span>
    </div>
  )
}

/** Spy Talk: one question, one answer, one doubt; and the place, face down. Tap the one who's bluffing. */
const Talk = () => {
  const { lang } = useLang()
  const t = homeTable(lang).twoGames.talk
  const site = useT().home
  const stage = useRef<HTMLDivElement>(null)
  const [wait, setWait] = useState(false)
  const [pick, setPick] = useState<AgentKey | null>(null)
  const verdict = homeTable(lang).twoGames.sketch
  const plain = (k: AgentKey) => site.who.agents[NAME[k]].replace(/\u00AD/g, '')
  useOnArrival(
    stage,
    0.4,
    () => setWait(true),
    () => setWait(false),
  )
  const lines: { key: AgentKey; text: string; end?: boolean }[] = [
    { key: 'coral', text: t.question },
    { key: 'blue', text: t.answer, end: true },
    { key: 'teal', text: t.doubt },
  ]
  /** The one whose answer fits anywhere. */
  const bluffer: AgentKey = 'blue'
  return (
    <article className={`${s.panel} ${s.talk}`}>
      <div className={s.inner}>
        <header className={s.head}>
          <h3 className={s.name}>{site.how.talk.name}</h3>
          <p className={s.line}>{t.line}</p>
        </header>
        <div className={`${s.moment} ${s.table}`} ref={stage} data-wait={wait ? '' : undefined} data-told={pick ? '' : undefined}>
          <ol className={s.lines}>
            {lines.map((l, i) => (
              <li key={l.key}>
                <button
                  type="button"
                  className={s.say}
                  data-end={l.end ? '' : undefined}
                  data-pick={pick === l.key ? '' : undefined}
                  data-spy={pick && l.key === bluffer ? '' : undefined}
                  aria-disabled={pick ? true : undefined}
                  style={{ '--ink': TURNS.find((x) => x.key === l.key)!.ink, '--n': i } as CSSProperties}
                  onClick={() => !pick && setPick(l.key)}
                >
                  <img className={s.face} src={FACE[l.key]} alt="" width="200" height="200" loading="lazy" decoding="async" />
                  <span className={s.bubble}>
                    <span className={s.from}>{plain(l.key)}</span>
                    <span className={s.words}>{l.text}</span>
                    {pick && l.key === bluffer && <span className={s.badge}>{verdict.spy}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <PeekCard shown={pick !== null} />
          <div className={s.verdict}>
            <p className={s.ask} aria-hidden={pick ? true : undefined}>
              {verdict.ask}
            </p>
            <div className={s.told} aria-live="polite">
              {pick && (
                <p>
                  <strong>{pick === bluffer ? verdict.right : verdict.wrong(plain(pick))}</strong> {t.placeIs}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

/** The two games side by side, edge to edge (one over the other on a phone). */
const TwoGames = () => {
  const { lang } = useLang()
  const t = homeTable(lang).twoGames
  const ref = useReveal<HTMLElement>(`.${w.reveal}`)
  return (
    <section ref={ref} className={`${w.section} ${s.section}`} aria-labelledby="two-games-title">
      <div className={w.wide}>
        <h2 id="two-games-title" className={`${w.title} ${w.reveal}`}>
          {t.title}
          {lang === 'zh-Hans' ? '' : ' '}
          <span className={w.mark}>{t.mark}</span>
        </h2>
      </div>
      <div className={s.panels}>
        <Sketch />
        <Talk />
      </div>
    </section>
  )
}

export default TwoGames
