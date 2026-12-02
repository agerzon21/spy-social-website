import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react'
import { artKey, attributesOf, type ArchiveData } from '../../lib/archive'
import { useArchive } from './useArchive'
import { LIVE } from '../../lib/legalRelease'
import { explainerStrings, VAULT_EFFECTS } from './explainerStrings'
import { Tip } from './Tip'
import s from './archive.module.css'
import x from './explainer.module.css'

/**
 * The hue, read digit by digit (archive-home-explainer-1202, owner Wed Dec 2 ~11:40): the example number with its five
 * marked digits, the five cards that say what each decides, and a row of ten for each. Pointing at a digit (or
 * focusing it, or tapping it) lights its card, and pointing at a card lights its digits.
 *
 *   group   digits   card
 *   v       1        the variant (a Spy Cat's breed)
 *   c       2        the colour
 *   d       3, 4     its details (a cat's neckwear and headwear)
 *   fx      5        the Vault effect: an Intercepted Unique only (the app's lib/unique/vaultEffect: the first digit the
 *                    look doesn't read, the 5th on the Spy Cat)
 *   rest    6..16    its exact shade (the card lights 5..16: every digit past the fourth shades the colour)
 */
type Group = 'v' | 'c' | 'd' | 'fx' | 'rest'

const GROUPS: { g: Group; from: number; to: number }[] = [
  { g: 'v', from: 1, to: 1 },
  { g: 'c', from: 2, to: 2 },
  { g: 'd', from: 3, to: 4 },
  { g: 'fx', from: 5, to: 5 },
  { g: 'rest', from: 6, to: 16 },
]
/** The digits that carry a numbered mark under them. */
const MARKED = 5
/**
 * The Vault effects' looks (the example's effect name and the row of ten drawn effects): LIVE.archiveVaultEffect, the
 * switch the Archive item page shares (OFF until the app's stack-20 is on phones; node scripts/flip-switch.mjs
 * archiveVaultEffect). The 5th digit and its card always show: they explain the number, not one copy's look.
 */
const FX_LOOKS = LIVE.archiveVaultEffect

/** The digits a group lights in the number. */
const lit = (g: Group | null, place: number) =>
  g === null ? false : g === 'rest' ? place >= 5 : GROUPS.some((x) => x.g === g && place >= x.from && place <= x.to)

/** The cat the rows show (the float example's item). */
const CAT = 'accessory_spy_cat'

export function FloatExplainer({ float, label, data }: { float: string; label: ReactNode; data: ArchiveData | null }) {
  const { w, lang, locale } = useArchive()
  const h = w.home.float
  const t = explainerStrings(lang)
  const [hover, setHover] = useState<Group | null>(null)
  const [pinned, setPinned] = useState<Group | null>(null)
  const active = hover ?? pinned
  const root = useRef<HTMLDivElement>(null)
  const cards = useRef<Partial<Record<Group, HTMLLIElement | null>>>({})

  // A tap elsewhere, or Escape, lets a pinned digit go.
  useEffect(() => {
    if (!pinned) return
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setPinned(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPinned(null)
    }
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [pinned])

  const digits = (float.split('.')[1] ?? '').replace(/\D/g, '').padEnd(16, '0').slice(0, 16).split('')
  const attrs = attributesOf(data, CAT, float)
  const item = data?.items[CAT]
  const byPlace = (p: number) => item?.attrs.find((a) => a.place === p)
  const breed = byPlace(1)
  const colour = byPlace(2)
  const mine = (p: number) => attrs.find((a) => a.place === p)?.digit ?? -1
  const fxDigit = Number(digits[4] ?? 0)
  const fxColour = attrs.find((a) => a.place === 2)?.hex ?? '#ffd666'
  const colourDigit = Math.max(0, mine(2))

  const cardsList: { g: Group; n: string; what: string; text: string; tag?: string; tip?: string }[] = [
    { g: 'v', ...h.digits[0] },
    { g: 'c', ...h.digits[1] },
    { g: 'd', ...h.digits[2] },
    { g: 'fx', ...t.fifth, tip: t.tips.fifth },
    { g: 'rest', ...h.digits[3], tip: t.tips.rest.replace('{n}', (1e16).toLocaleString(locale)) },
  ]

  /** Pointing, focus and taps, the same on a digit and on a card. */
  const bind = (g: Group, scrollTo: boolean) => ({
    onPointerEnter: (e: RPointerEvent) => {
      if (e.pointerType === 'mouse') setHover(g)
    },
    onPointerLeave: (e: RPointerEvent) => {
      if (e.pointerType === 'mouse') setHover(null)
    },
    onFocus: () => setHover(g),
    onBlur: () => setHover(null),
    onClick: () => {
      const next = pinned === g ? null : g
      setPinned(next)
      // A tap on a digit brings its card into view (a phone shows one or two cards under the number).
      const card = cards.current[g]
      if (next && scrollTo && card) {
        const r = card.getBoundingClientRect()
        if (r.top < 0 || r.bottom > window.innerHeight) {
          const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          card.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' })
        }
      }
    },
  })

  const fxLine = `${t.fxExample}: ${t.effects[VAULT_EFFECTS[fxDigit]]}`

  return (
    <div ref={root} className={`${x.explainer} ${active ? x.engaged : ''}`} data-active={active ?? undefined}>
      <div className={s.floatBox}>
        <div className={`${s.floatLabel} ${x.labelRow}`}>
          <span>{label}</span>
          <Tip label={t.more.replace('{t}', w.item.float)} text={t.tips.hue} />
        </div>
        <div className={`${s.floatDigits} ${x.digits}`}>
          {/* The number for a screen reader in one piece; each group's button names what it decides. */}
          <span className={s.srOnly}>{float}</span>
          <span className={s.lead} aria-hidden>
            0.
          </span>
          {GROUPS.map(({ g, from, to }) => {
            const card = cardsList.find((c) => c.g === g)!
            return (
              <button
                key={g}
                type="button"
                className={`${x.group} ${x[`g_${g}`]}`}
                aria-label={`${card.n}: ${card.what}`}
                aria-pressed={pinned === g}
                aria-describedby={`digit-text-${g}`}
                {...bind(g, true)}
              >
                {digits.slice(from - 1, to).map((d, i) => {
                  const place = from + i
                  const mark = place <= MARKED ? String(place) : null
                  return (
                    <span
                      key={place}
                      aria-hidden
                      className={`${s.d} ${x.dg} ${mark ? `${x.marked} ${x[`m${place}`]}` : ''} ${lit(active, place) ? x.on : ''}`}
                      data-n={mark ?? undefined}
                    >
                      {d}
                    </span>
                  )
                })}
              </button>
            )
          })}
        </div>
        <div className={s.floatSub}>
          {attrs.map((a) => `${a.label}: ${a.value}`).join('  ·  ')}
          {attrs.length > 0 && FX_LOOKS ? (
            <>
              {'  ·  '}
              <span className={x.fxLine}>{fxLine}</span>
            </>
          ) : null}
        </div>
        <p className={x.hint}>{t.hint}</p>
      </div>

      <ul className={`${s.digitGrid} ${x.cards} ${x.five}`}>
        {cardsList.map((c) => (
          <li
            key={c.g}
            ref={(el) => {
              cards.current[c.g] = el
            }}
            className={`${s.digitCard} ${x.card} ${x[`c_${c.g}`]} ${active === c.g ? x.cardOn : ''}`}
            // A card answers the keyboard too: focusing it lights its digits (archive-home-explainer-1202).
            tabIndex={0}
            role="group"
            aria-label={`${c.n}: ${c.what}`}
            {...bind(c.g, false)}
          >
            <div className={x.cardHead}>
              <div className={s.digitN}>{c.n}</div>
              {c.tip ? <Tip label={t.more.replace('{t}', c.what)} text={c.tip} /> : null}
            </div>
            <div className={s.digitWhat}>{c.what}</div>
            {c.tag ? <span className={x.tag}>{c.tag}</span> : null}
            <p id={`digit-text-${c.g}`}>{c.text}</p>
          </li>
        ))}
      </ul>
      <p className={s.scaleNote}>{h.pattern}</p>

      <Row id="ten-variants" title={h.variantsTitle} mark="1" group="v">
        {Array.from({ length: 10 }, (_, d) => (
          <figure key={d} className={`${s.tenCell} ${x.zoomCell} ${mine(1) === d ? x.mine : ''}`} style={{ margin: 0 }}>
            <img src={artKey(`x-cat-d1-${d}-z`)} alt="" width={320} height={320} loading="lazy" decoding="async" />
            <figcaption className={s.tenDigit}>
              <b>{d}</b>
              <span>{breed?.values[d]?.name}</span>
            </figcaption>
          </figure>
        ))}
      </Row>

      <Row id="ten-colours" title={h.coloursTitle} mark="2" group="c">
        {Array.from({ length: 10 }, (_, d) => (
          <figure key={d} className={`${s.tenCell} ${x.zoomCell} ${mine(2) === d ? x.mine : ''}`} style={{ margin: 0 }}>
            <img src={artKey(`x-cat-d2-${d}-z`)} alt="" width={320} height={320} loading="lazy" decoding="async" />
            <figcaption className={s.tenDigit}>
              <b>{d}</b>
              {colour?.values[d]?.hex ? <span className={s.sw} style={{ background: colour.values[d].hex ?? undefined }} aria-hidden /> : null}
              <span>{colour?.values[d]?.name}</span>
            </figcaption>
          </figure>
        ))}
      </Row>

      {/* Digits 3 and 4: the names only (the app's own, in the reader's language): a row of pictures each would crowd the page. */}
      <div className={s.ten}>
        <h3 className={`${s.tenTitle} ${x.rowTitle}`} id="ten-details">
          <span className={`${x.rowMark} ${x.m3}`} aria-hidden dir="ltr">
            3·4
          </span>
          {t.detailsTitle}
        </h3>
        <div className={x.names} role="region" aria-labelledby="ten-details" tabIndex={0}>
          {[3, 4].map((p) => {
            const a = byPlace(p)
            return (
              <div key={p} className={x.nameRow}>
                <div className={x.nameLabel}>
                  <b>{p}</b>
                  {a?.label}
                </div>
                <ol className={x.nameList}>
                  {Array.from({ length: 10 }, (_, d) => (
                    <li key={d} className={mine(p) === d ? x.mine : ''}>
                      <b>{d}</b>
                      <span>{a?.values[d]?.name}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )
          })}
        </div>
      </div>

      {FX_LOOKS ? (
        <>
      {/* Digit 5: the ten Vault effects, drawn as the app draws them (components/rarity/OriginGlow) round the cat, in its colour. */}
      <Row id="ten-effects" title={t.fxTitle} mark="5" group="fx" note={t.fxNote}>
        {VAULT_EFFECTS.map((fx, d) => (
          <figure key={fx} className={`${s.tenCell} ${x.fxCell} ${fxDigit === d ? x.mine : ''}`} style={{ margin: 0 }}>
            <div className={`${x.fxTile} ${x[`fx_${fx}`]}`} style={{ ['--fx' as string]: fxColour }}>
              <img src={artKey(`x-cat-d2-${colourDigit}-z`)} alt="" width={320} height={320} loading="lazy" decoding="async" />
              <FxMarks fx={fx} />
            </div>
            <figcaption className={s.tenDigit}>
              <b>{d}</b>
              <span>{t.effects[fx]}</span>
            </figcaption>
          </figure>
        ))}
      </Row>
        </>
      ) : null}
    </div>
  )
}

/** A row of ten under its digit's mark; scrolls sideways on a phone (a Tab stop, so a keyboard can scroll it too). */
function Row({ id, title, mark, group, note, children }: { id: string; title: string; mark: string; group: Group; note?: string; children: ReactNode }) {
  return (
    <div className={s.ten}>
      <h3 className={`${s.tenTitle} ${x.rowTitle}`} id={id}>
        <span className={`${x.rowMark} ${x[`m${mark}`]}`} aria-hidden>
          {mark}
        </span>
        {title}
      </h3>
      {note ? <p className={x.rowNote}>{note}</p> : null}
      {/* Each picture's alt is empty: its caption names it (said once, not twice). */}
      <div className={`${s.tenRow} ${x[`row_${group}`] ?? ''}`} role="region" aria-labelledby={id} tabIndex={0}>
        {children}
      </div>
    </div>
  )
}

/** The pieces an effect draws on top of the picture (the rest are borders and gradients in CSS). */
function FxMarks({ fx }: { fx: (typeof VAULT_EFFECTS)[number] }) {
  if (fx === 'corners')
    return (
      <span className={x.fxCorners} aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </span>
    )
  if (fx === 'seal')
    return (
      <span className={x.fxSeal} aria-hidden>
        <i />
      </span>
    )
  if (fx === 'ticks')
    return (
      <span className={x.fxTicks} aria-hidden>
        {['t', 'b', 'l', 'r'].map((k) => (
          <span key={k} className={x[`tk_${k}`]}>
            <i />
            <i />
            <i />
          </span>
        ))}
      </span>
    )
  if (fx === 'glint')
    return (
      <span className={x.fxGlint} aria-hidden>
        <svg width={28} height={28} viewBox="0 0 20 20" focusable={false}>
          <path d="M10 0 L11.6 8.4 L20 10 L11.6 11.6 L10 20 L8.4 11.6 L0 10 L8.4 8.4 Z" fill="#fff" stroke="var(--fx)" strokeWidth={1.2} />
        </svg>
      </span>
    )
  return <span className={x.fxOver} aria-hidden />
}
