import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import coral from '../../../assets/home/agents/b-coral.svg'
import teal from '../../../assets/home/agents/b-teal.svg'
import yellow from '../../../assets/home/agents/b-yellow.svg'
import thumbs from '../../../assets/home/wow/dealtIn-thumbs.webp'
import { useLang } from '../../../i18n'
import { noir } from '../../../theme/skins/noir'
import StoreBadges from '../../ui/StoreBadges'
import s from './DealtIn.module.css'
import { dealRound, isRight, PLACES, type PlaceId, type Round, type SuspectId } from './dealtIn.round'
import { homeTable } from './homeStrings'
import Card from './dealtInCard'
import DealtInLamp from './dealtInLamp'
import { useInView } from './useReveal'
import wow from './wow.module.css'

const PORTRAIT: Record<SuspectId, string> = { Teal: teal, Coral: coral, Yellow: yellow }

/*
 * One round, in order: `idle` (the card lies face down) → `reveal` (the lamp's 2.2 s, CSS: dealtIn*.module.css) →
 * `talk` (the card steps aside, the three agents answer one by one) → `pick` → `hush` (half a second of nothing) →
 * `over` (the stamp).
 */
type Phase = 'idle' | 'reveal' | 'talk' | 'pick' | 'hush' | 'over'

const REVEAL_MS = 2200
/** The card's face is up from here on; how long it stays big after the lights are back. */
const FACE_MS = 1000
const READ_MS = 900
const FIRST_LINE_MS = 700
const NEXT_LINE_MS = 1250
const HUSH_MS = 650
const TURN_BACK_MS = 320

// The room is dark in both themes (the lamp is the only light), so it always wears the dark palette.
const c = noir.colors
const NIGHT = {
  '--ss-page': c.page, '--ss-band': c.band, '--ss-deep': c.deep, '--ss-text': c.text, '--ss-muted': c.muted, '--ss-line': c.line,
  '--ss-line-strong': c.lineStrong, '--ss-control': c.control, '--ss-surface-strong': c.surfaceStrong, '--ss-highlight': c.highlight,
  '--ss-accent': c.accent, '--ss-accent-hover': c.accentHover, '--ss-accent-text': c.accentText, '--ss-on-accent': c.onAccent, '--ss-focus': c.focus,
} as CSSProperties

/** A title and its full stop in the accent colour, which never drops to a line of its own (Chinese breaks anywhere: its last letter holds it). */
const Dotted = ({ text, mark }: { text: string; mark: string }) => {
  const space = text.lastIndexOf(' ')
  const cut = space < 0 ? (/[\u4e00-\u9fff]$/.test(text) ? text.length - 1 : 0) : space + 1
  return (
    <>
      {text.slice(0, cut)}
      <span style={{ whiteSpace: 'nowrap' }}>
        {text.slice(cut)}
        <span className={wow.mark}>{mark}</span>
      </span>
    </>
  )
}

/** A title's longest word in letters (with the full stop): the CSS keeps it inside its column. */
const fit = (title: string) => ({ '--long': Math.max(...title.split(/\s+/).map((w) => w.length)) + 0.5 }) as CSSProperties

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The home page's "how it plays": one card under a lamp, dealt to the visitor, and twenty seconds of a real round.
 * No props. Before JavaScript it is the still room with the game's three lines under it.
 */
const DealtIn = () => {
  const { lang, t: site } = useLang()
  const t = homeTable(lang).dealtIn
  const [live, onScreen] = useInView<HTMLElement>(0.05, false)
  const [round, setRound] = useState<Round | null>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const [said, setSaid] = useState(0)
  const [choice, setChoice] = useState<SuspectId | PlaceId | null>(null)
  const [focusAt, setFocusAt] = useState(0)
  const [told, setTold] = useState('')

  const stage = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLButtonElement>(null)
  const corner = useRef<HTMLSpanElement>(null)
  const ask = useRef<HTMLDivElement>(null)
  const again = useRef<HTMLButtonElement>(null)
  const options = useRef<(HTMLButtonElement | null)[]>([])
  const timers = useRef<number[]>([])

  const later = (ms: number, then: () => void) => void timers.current.push(window.setTimeout(then, ms))
  const stop = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  useEffect(() => stop, [])

  // The first card is dealt when the section comes near, so its picture and lettering are there before the tap.
  useEffect(() => {
    const el = live.current
    if (!el) return
    const deal = () => setRound((r) => r ?? dealRound())
    if (typeof IntersectionObserver === 'undefined') return deal()
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        deal()
      },
      { rootMargin: '700px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [live])

  const agentName = (id: SuspectId) => site.home.who.agents[id].replace(/­/g, '')
  const playing = phase === 'talk' || phase === 'pick' || phase === 'hush' || phase === 'over'

  /** Where the card goes while the agents talk: the corner the question leaves free (a phone); on a computer it stays. */
  const aim = useCallback(() => {
    const el = card.current
    const to = corner.current
    if (!el || !to) return
    const size = to.offsetWidth ? to.offsetWidth / el.offsetWidth : 1
    const box = stage.current!.getBoundingClientRect()
    const slot = el.parentElement!.parentElement!.getBoundingClientRect()
    const at = to.getBoundingClientRect()
    const x = to.offsetWidth ? at.left - box.left + at.width / 2 - (slot.left - box.left + slot.width / 2) : 0
    const y = to.offsetWidth ? at.top - slot.top : 0
    for (const [k, v] of [['--to-x', `${x}px`], ['--to-y', `${y}px`], ['--to-size', String(size)]]) stage.current!.style.setProperty(k, v)
  }, [])
  useEffect(() => {
    if (!playing) return
    addEventListener('resize', aim)
    return () => removeEventListener('resize', aim)
  }, [playing, aim])

  const toTalk = () => {
    stop()
    aim()
    setPhase('talk')
    if (calm()) {
      setSaid(3)
      setPhase('pick')
      return
    }
    for (let i = 0; i < 3; i++) later(FIRST_LINE_MS + i * NEXT_LINE_MS, () => setSaid(i + 1))
    later(FIRST_LINE_MS + 2 * NEXT_LINE_MS + 550, () => setPhase('pick'))
  }

  // The question takes the focus from the card once it shows, so a keyboard and a screen reader go on from there.
  useEffect(() => {
    if (playing && document.activeElement === card.current) ask.current?.focus({ preventScroll: true })
  }, [playing])

  const tapCard = () => {
    if (phase !== 'idle') return
    const dealt = round ?? dealRound()
    if (!round) setRound(dealt)
    stop()
    setPhase('reveal')
    const still = calm()
    // The whole round needs the stage on screen: bring in what's cut off, under cover of the dark.
    const box = stage.current!.getBoundingClientRect()
    const bar = 72
    if (box.top < bar || box.bottom > innerHeight) {
      const room = innerHeight - bar
      const top = box.height > room || box.top < bar ? box.top - bar : box.bottom - innerHeight + 16
      scrollBy({ top, behavior: still ? 'auto' : 'smooth' })
    }
    later(still ? 0 : FACE_MS, () => setTold(dealt.role === 'spy' ? t.aria.youAreSpy : t.aria.youAreLocal(t.places[dealt.place].name)))
    later(still ? 1400 : REVEAL_MS + READ_MS, toTalk)
  }

  const choose = (id: SuspectId | PlaceId) => {
    if (phase !== 'pick' || !round) return
    setChoice(id)
    setPhase('hush')
    later(calm() ? 0 : HUSH_MS, () => {
      setPhase('over')
      const end = ending(round, id)
      setTold(`${end.stamp}. ${end.truth}. ${end.line}`)
      later(60, () => again.current?.focus({ preventScroll: true }))
    })
  }

  /** Back to a face-down card; a finished round deals the other role next. */
  const reset = (next: boolean) => {
    stop()
    const old = round
    setPhase('idle')
    setSaid(0)
    setChoice(null)
    setFocusAt(0)
    setTold('')
    card.current?.focus({ preventScroll: true })
    if (next && old) later(calm() ? 0 : TURN_BACK_MS, () => setRound(dealRound({ role: old.role === 'spy' ? 'local' : 'spy', not: old.place })))
  }

  const ending = (r: Round, id: SuspectId | PlaceId) => {
    const v = t.verdict
    const win = isRight(r, id)
    if (r.role === 'local') {
      const truth = v.itWasAgent(agentName(r.spy!))
      return win ? { win, truth, ...v.localWin } : { win, truth, stamp: v.localLose.stamp, line: v.localLose.line(agentName(id as SuspectId)) }
    }
    return { win, truth: v.itWasPlace(t.places[r.place].name), ...(win ? v.spyWin : v.spyLose) }
  }
  const end = phase === 'over' && round && choice ? ending(round, choice) : null

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && phase !== 'idle') return reset(false)
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    const list = options.current.filter(Boolean)
    if (!step || phase !== 'pick' || !list.includes(e.target as HTMLButtonElement)) return
    e.preventDefault()
    const at = (focusAt + step + list.length) % list.length
    setFocusAt(at)
    list[at]?.focus()
  }

  const role = round?.role
  const isLocal = role === 'local'
  const place = round && t.places[round.place]
  const question = isLocal ? t.local : t.spy
  const [before, after = ''] = question.task.split('{place}')
  const canPick = phase === 'pick'

  return (
    <section
      ref={live}
      className={`${wow.section} ${s.room}`}
      style={NIGHT}
      aria-labelledby="dealt-in"
      data-phase={phase}
      data-role={role}
      data-playing={playing ? '' : undefined}
      data-live={onScreen ? '' : undefined}
      onKeyDown={onKeyDown}
    >
      <div className={s.wall} aria-hidden="true" />
      <DealtInLamp />
      <div className={s.night} aria-hidden="true" />
      <p className={s.sr} aria-live="polite">
        {told}
      </p>
      <div ref={stage} className={`${wow.wide} ${s.stage}`}>
        <div className={s.intro}>
          <h2 id="dealt-in" className={`${wow.title} ${s.title}`} style={fit(t.title)}>
            <Dotted text={t.title} mark={t.mark} />
          </h2>
          <p className={`${wow.lede} ${s.lede}`}>{t.lede}</p>
        </div>

        <div className={s.spot}>
          <div className={s.mover}>
            <button
              ref={card}
              type="button"
              className={s.card}
              onClick={tapCard}
              aria-disabled={phase !== 'idle' || undefined}
              aria-label={playing && place ? t.aria.cardUp(isLocal ? place.name : t.card.spyTitle) : t.aria.cardDown}
            >
              <Card t={t} round={round} over={phase === 'over'} />
            </button>
          </div>
        </div>

        <div className={s.ask}>
          <span ref={corner} className={s.corner} />
          <div ref={ask} tabIndex={-1} className={s.askWords} key={end ? 'end' : 'ask'}>
            <p className={`${wow.title} ${s.question}`} style={fit(end ? end.truth : question.title)}>
              {end ? <Dotted text={end.truth} mark={t.mark} /> : question.title}
            </p>
            <p className={s.task}>
              {end ? (
                end.line
              ) : (
                <>
                  {before}
                  {isLocal && <strong>{place?.name}</strong>}
                  {after}
                </>
              )}
            </p>
          </div>
        </div>

        <div className={s.table}>
          <ul className={s.agents} role={isLocal && playing ? 'radiogroup' : undefined} aria-label={isLocal && playing ? t.local.title : undefined}>
            {(round?.lines ?? PLACELESS).map((line, i) => {
              const id = line.suspect
              const spoke = playing && said > i
              const words = t.places[round?.place ?? PLACES[0]]
              const inside = (
                <>
                  <img className={s.portrait} src={PORTRAIT[id]} alt="" width={200} height={200} loading="lazy" decoding="async" />
                  <span className={s.says}>
                    <span className={s.agent}>{agentName(id)}</span>
                    <span className={s.q}>{spoke ? t.questions[line.q] : ' '}</span>
                    <span className={s.a}>{spoke ? (line.bluff ? words.spy : words.local)[line.q] : ' '}</span>
                  </span>
                  {isLocal && spoke && (
                    <span className={s.tag}>{end && round?.spy === id ? t.local.spy : t.local.accuse}</span>
                  )}
                </>
              )
              const state = {
                'data-spoke': spoke ? '' : undefined,
                'data-chosen': choice === id ? '' : undefined,
                'data-spy': end && round?.spy === id ? '' : undefined,
              }
              return (
                <li key={id} role={isLocal && playing ? 'presentation' : undefined}>
                  {isLocal && playing ? (
                    <button
                      ref={(el) => void (options.current[i] = el)}
                      type="button"
                      role="radio"
                      aria-checked={choice === id}
                      aria-disabled={!canPick || undefined}
                      tabIndex={canPick && focusAt === i ? 0 : -1}
                      className={s.row}
                      onClick={() => choose(id)}
                      {...state}
                    >
                      {inside}
                    </button>
                  ) : (
                    <div className={s.row} {...state}>
                      {inside}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>

          <div className={s.next}>
            {role === 'spy' && (canPick || phase === 'hush') && (
              <div className={s.places} role="radiogroup" aria-label={t.spy.title}>
                {round!.places.map((id, i) => (
                  <button
                    key={id}
                    ref={(el) => void (options.current[i] = el)}
                    type="button"
                    role="radio"
                    aria-checked={choice === id}
                    aria-disabled={!canPick || undefined}
                    tabIndex={focusAt === i ? 0 : -1}
                    className={s.place}
                    data-chosen={choice === id ? '' : undefined}
                    onClick={() => choose(id)}
                    style={{ '--n': i } as CSSProperties}
                  >
                    <span className={s.thumb} style={{ backgroundImage: `url(${thumbs})`, backgroundPositionX: `${PLACES.indexOf(id) * 25}%` }} />
                    {t.places[id].name}
                  </button>
                ))}
              </div>
            )}
            {isLocal && playing && !end && <p className={s.hint}>{t.local.hint}</p>}
            {end && (
              <div className={s.end}>
                <button ref={again} type="button" className={s.again} onClick={() => reset(true)}>
                  {t.again}
                </button>
                <div className={s.stores}>
                  <StoreBadges />
                </div>
              </div>
            )}
          </div>
        </div>

        {end && (
          <p className={s.stamp} data-win={end.win ? '' : undefined} style={{ '--letters': end.stamp.length } as CSSProperties} aria-hidden="true">
            {end.stamp}
          </p>
        )}

        <ul className={s.beats}>
          {t.beats.map((beat) => (
            <li key={beat}>{beat}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** The agents before a round is dealt (and on the server): they sit there and say nothing. */
const PLACELESS: Round['lines'] = [
  { suspect: 'Teal', q: 0, bluff: false },
  { suspect: 'Coral', q: 1, bluff: false },
  { suspect: 'Yellow', q: 2, bluff: false },
]

export default DealtIn
