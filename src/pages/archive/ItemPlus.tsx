/**
 * archive-item-plus-1202 (owner Wed Dec 2 ~12:45; ./plusRules has the rules and the words): a Unique page's trait scales
 * on its certificate, its animations under its picture, and "About this Unique" in the room left under the picture.
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { FaPlay, FaXmark } from 'react-icons/fa6'
import Link from '../../components/SiteLink'
import ui from '../../components/ui/ui.module.css'
import { itemType, type ArchiveUnique } from '../../lib/archive'
import { fetchMarket, itemPath } from '../../lib/market'
import type { LangCode } from '../../i18n'
import { animsOf, embedUrl, EMBED_ORIGIN, loadAnimList, plusWords, type AnimKind, type CopyOrigin, type ScaleValue } from './plusRules'
import { dayText, fmt } from './useArchive'
import s from './archive.module.css'
import p from './itemPlus.module.css'

// ------------------------------------------------------------------ the certificate's traits and their scales

/**
 * One certificate row that explains itself on hover, focus or a tap. A trait (LIGHT, COLOR...): its whole scale (`at`:
 * this copy's value's index in `values`). With `descs` (the Origin row): each value's meaning; the hover shows this
 * copy's, and `allLabel` adds a link that opens all of them with this one marked.
 */
export type Trait = {
  key: string
  label: string
  /** The float's digit it reads (null: none, the Origin). */
  place: number | null
  value: string
  hex: string | null
  values: ScaleValue[]
  at: number
  /** A line under the value (the vault effect's: who has one). */
  note?: string
  wide?: boolean
  /** The fifth number's look (its digit mark in the float's gold). */
  fifth?: boolean
  /** Each value's meaning, by index (the Origin row's). */
  descs?: string[]
  /** The "All origin types" link (with `descs`). */
  allLabel?: string
  /** A line over the list of all (with `descs`). */
  allIntro?: string
  /** A line under the scale (Blackout's light, eyes and exit: the Eclipse's rule). */
  foot?: string
}

type Open = { key: string; top: number; x: number; pinned: boolean; all: boolean }

/**
 * The certificate's list: the traits first (each a button: hover, focus or tap shows its scale), then `children` (the
 * certificate's other rows, as they were). The scale opens under the trait's cell, across the certificate; one at a
 * time; Escape, a tap elsewhere or leaving it closes it. `onActive`: the open trait's digit place (the float marks it).
 */
export function TraitList({ traits, lang, onActive, children }: { traits: Trait[]; lang: LangCode; onActive?: (place: number | null) => void; children?: ReactNode }) {
  const pw = plusWords(lang)
  const wrap = useRef<HTMLDivElement>(null)
  const cells = useRef(new Map<string, HTMLDivElement>())
  const [open, setOpen] = useState<Open | null>(null)
  const closeTimer = useRef<number | null>(null)
  const popId = useId()

  const place = useCallback((key: string, pinned: boolean, all = false) => {
    const cell = cells.current.get(key)
    if (!cell || !wrap.current) return
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = null
    setOpen((o) => ({ key, top: cell.offsetTop + cell.offsetHeight, x: cell.offsetLeft + cell.offsetWidth / 2, pinned, all: all || (!!o?.all && o.key === key && o.pinned) }))
  }, [])
  const close = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = null
    setOpen(null)
  }, [])
  const closeSoon = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen((o) => (o?.pinned ? o : null)), 160)
  }, [])

  const active = open ? traits.find((t) => t.key === open.key) ?? null : null
  useEffect(() => onActive?.(active?.place ?? null), [active?.place, onActive])
  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
  }, [])

  // A tap or a click elsewhere, or Escape, closes it. A resize (a phone's address bar on scroll, a turn) moves it to
  // its trait's new place.
  const openKey = open?.key
  useEffect(() => {
    if (!openKey) return
    const move = () => {
      const cell = cells.current.get(openKey)
      if (cell) setOpen((o) => (o && o.key === openKey ? { ...o, top: cell.offsetTop + cell.offsetHeight, x: cell.offsetLeft + cell.offsetWidth / 2 } : o))
    }
    window.addEventListener('resize', move)
    return () => window.removeEventListener('resize', move)
  }, [openKey])
  useEffect(() => {
    if (!open) return
    const down = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) close()
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('pointerdown', down)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('keydown', key)
    }
  }, [open, close])

  const counts = active ? active.values.map((v) => v.digits.length) : []
  const even = counts.length > 0 && counts.every((n) => n === counts[0])

  return (
    <div className={p.traitsWrap} ref={wrap}>
      <dl className={s.attrs}>
        {traits.map((t) => (
          <div
            key={t.key}
            ref={(el) => {
              if (el) cells.current.set(t.key, el)
              else cells.current.delete(t.key)
            }}
            className={`${s.attr} ${p.trait} ${t.wide ? s.wide : ''} ${open?.key === t.key ? p.traitOn : ''}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && !(open?.pinned && open.key === t.key) && place(t.key, false)}
            onPointerLeave={(e) => e.pointerType === 'mouse' && closeSoon()}
          >
            <dt>{t.label}</dt>
            <dd>
              {t.hex ? <span className={s.sw} style={{ background: t.hex }} aria-hidden /> : null}
              <button
                type="button"
                className={p.traitBtn}
                aria-expanded={open?.key === t.key && !open.all}
                aria-controls={open?.key === t.key ? popId : undefined}
                aria-describedby={open?.key === t.key && !open.all ? popId : undefined}
                aria-label={t.descs ? `${t.label}: ${t.value}` : `${pw.seeAll(t.label)}. ${t.value}`}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && place(t.key, false)}
                onBlur={(e) => {
                  // A keyboard-pinned scale closes when focus leaves the traits (review: it stayed open after Tab).
                  if (!wrap.current?.contains(e.relatedTarget as Node)) close()
                  else closeSoon()
                }}
                onClick={() => (open?.key === t.key && open.pinned && !open.all ? close() : place(t.key, true))}
              >
                <span className={p.traitValue}>{t.value}</span>
              </button>
              {t.descs && t.allLabel ? (
                <button
                  type="button"
                  className={p.allBtn}
                  aria-expanded={open?.key === t.key && open.all}
                  aria-controls={open?.key === t.key ? popId : undefined}
                  aria-describedby={open?.key === t.key && open.all ? popId : undefined}
                  onClick={() => (open?.key === t.key && open.all ? close() : place(t.key, true, true))}
                >
                  {t.allLabel}
                </button>
              ) : null}
              {t.place != null ? (
                <span className={`${s.attrDigit} ${t.fifth ? p.fifthDigit : ''}`} aria-hidden>
                  {t.place}
                </span>
              ) : null}
            </dd>
            {t.note ? <dd className={p.traitNote}>{t.note}</dd> : null}
          </div>
        ))}
        {children}
      </dl>

      {active && open ? (
        <div
          id={popId}
          role="tooltip"
          aria-label={active.descs ? (open.all && active.allLabel ? active.allLabel : `${active.label}: ${active.value}`) : pw.seeAll(active.label)}
          className={p.pop}
          style={{ top: open.top - 1, '--caret': `${open.x}px` } as React.CSSProperties}
          onPointerEnter={(e) => e.pointerType === 'mouse' && place(active.key, open.pinned)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && closeSoon()}
        >
          <div className={p.popHead}>
            <span>{open.all && active.allLabel ? active.allLabel : active.label}</span>
            {active.place != null ? <span>{pw.digit(String(active.place))}</span> : null}
          </div>
          {active.descs ? (
            open.all ? (
              <>
                {active.allIntro ? <p className={p.popIntro}>{active.allIntro}</p> : null}
                <ul className={p.meanings}>
                  {active.values.map((v, i) => (
                    <li key={i} className={i === active.at ? p.meaningHere : undefined} aria-current={i === active.at ? 'true' : undefined}>
                      <span className={p.meaningName}>
                        {v.name}
                        {i === active.at ? <span className={p.thisTag}>{pw.thisOne}</span> : null}
                      </span>
                      <span className={p.meaningText}>{active.descs?.[i]}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className={p.meaningOne}>
                <span className={p.meaningName}>{active.value}</span>
                <span className={p.meaningText}>{active.descs[active.at]}</span>
              </div>
            )
          ) : (
            <>
              <ol className={p.scale}>
                {active.values.map((v, i) => (
                  <li key={i} className={i === active.at ? p.here : undefined} aria-current={i === active.at ? 'true' : undefined}>
                    <span className={p.bar} style={v.hex ? { background: v.hex } : undefined} aria-hidden />
                    <span className={p.dig} aria-hidden>
                      {v.digits.join(' · ')}
                    </span>
                    <span className={p.name}>{v.name}</span>
                    {!even ? <span className={p.odds}>{`${v.digits.length}/10`}</span> : null}
                    {i === active.at ? <span className={s.srOnly}>{` (${pw.thisOne})`}</span> : null}
                  </li>
                ))}
              </ol>
              <p className={p.popFoot}>
                {even && counts[0] === 1 ? pw.equal : null}
                {active.fifth ? <span className={p.popNote}>{pw.effectNote}</span> : null}
                {active.foot ? <span className={p.popNote}>{active.foot}</span> : null}
              </p>
            </>
          )}
        </div>
      ) : null}
    </div>
  )
}

// ------------------------------------------------------------------ the animations

/** The buttons under the picture: only those the embed has for this item, only once it answers. */
export function AnimButtons({ item, serial, lang, title }: { item: string; serial: number; lang: LangCode; title: string }) {
  const pw = plusWords(lang)
  const [kinds, setKinds] = useState<AnimKind[]>([])
  const [playing, setPlaying] = useState<AnimKind | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  // Focus goes back to the button that opened the dialog once it is gone (the page is inert until then).
  const refocus = useRef(false)
  useEffect(() => {
    if (playing || !refocus.current) return
    refocus.current = false
    opener.current?.focus()
  }, [playing])
  useEffect(() => {
    let live = true
    loadAnimList().then((l) => live && setKinds(animsOf(l, item)))
    return () => {
      live = false
    }
  }, [item])
  if (!kinds.length) return null
  return (
    <>
      <div className={p.anims} role="group" aria-label={title}>
        {kinds.map((k) => {
          return (
            <button
              key={k}
              type="button"
              className={`${ui.btn} ${ui.secondary} ${p.animBtn}`}
              aria-label={pw.animsA11y[k]}
              aria-haspopup="dialog"
              onClick={(e) => {
                opener.current = e.currentTarget
                setPlaying(k)
              }}
            >
              <FaPlay aria-hidden focusable={false} />
              <span>{pw.anims[k]}</span>
            </button>
          )
        })}
      </div>
      {playing ? (
        <AnimModal
          src={embedUrl(item, serial, playing, lang)}
          label={`${pw.anims[playing]} · ${title}`}
          lang={lang}
          onClose={() => {
            refocus.current = true
            setPlaying(null)
          }}
        />
      ) : null}
    </>
  )
}

function AnimModal({ src, label, lang, onClose }: { src: string; label: string; lang: LangCode; onClose: () => void }) {
  const pw = plusWords(lang)
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  const closeBtn = useRef<HTMLButtonElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const box = useRef<HTMLDivElement>(null)

  // The page behind is inert while the dialog is open (no focus, no reading), and doesn't scroll.
  useLayoutEffect(() => {
    closeBtn.current?.focus()
    const was = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const root = document.getElementById('root')
    root?.setAttribute('inert', '')
    return () => {
      document.body.style.overflow = was
      root?.removeAttribute('inert')
    }
  }, [])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      // Focus stays in the dialog: its close button is its one stop (the frame is out of the tab order).
      if (e.key === 'Tab') {
        e.preventDefault()
        closeBtn.current?.focus()
      }
    }
    const msg = (e: MessageEvent) => {
      if (e.origin !== EMBED_ORIGIN || e.source !== frame.current?.contentWindow) return
      const d = e.data as { type?: unknown; event?: unknown } | null
      if (!d || d.type !== 'spysocial-embed') return
      if (d.event === 'ready' || d.event === 'started') setState('ready')
      else if (d.event === 'error') setState('error')
      // Escape pressed inside the frame (its focus is its own): the embed asks to close.
      else if (d.event === 'close') onClose()
    }
    window.addEventListener('keydown', key)
    window.addEventListener('message', msg)
    // No word from the embed in 20 s: say so rather than spin for ever.
    const slow = window.setTimeout(() => setState((st) => (st === 'loading' ? 'error' : st)), 20000)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('message', msg)
      window.clearTimeout(slow)
    }
  }, [onClose])

  return createPortal(
    <div className={p.backdrop} onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={p.dialog} role="dialog" aria-modal="true" aria-label={label} ref={box}>
        <div className={p.dialogHead}>
          <span>{label}</span>
          <button type="button" ref={closeBtn} className={p.close} onClick={onClose} aria-label={pw.close}>
            <FaXmark aria-hidden focusable={false} />
          </button>
        </div>
        <div className={p.frameBox}>
          {state !== 'error' ? <iframe ref={frame} src={src} title={label} allow="autoplay" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin" loading="eager" tabIndex={-1} className={p.frame} /> : null}
          {state === 'loading' ? <span className={p.spinner} aria-hidden /> : null}
          {state === 'error' ? (
            <p className={p.frameError} role="alert">
              {pw.animError}
            </p>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  )
}

// ------------------------------------------------------------------ about this Unique

/** The Legendary's own Black Market page, where the books have it (the market's list, matched by kind and code). */
function useMarketPath(kind: string | undefined, item: string, lang: LangCode): string | null {
  const [path, setPath] = useState<string | null>(null)
  useEffect(() => {
    if (!kind) return
    let live = true
    fetchMarket(lang)
      .then((l) => {
        if (!live || !l) return
        const hit = l.items.find((it) => !it.t && it.k === kind && it.i === item)
        setPath(hit ? itemPath(hit.c) : null)
      })
      .catch(() => undefined)
    return () => {
      live = false
    }
  }, [kind, item, lang])
  return path
}

/**
 * "About this Unique" (owner: "more info that makes sense"): its rarity and the Legendary it came from, its type and set,
 * how many Uniques that Legendary has, when it last changed hands, whether it can be traded (a Commissioned copy never:
 * the server's `tradable`, ARCHIVE-ORIGIN-RPC-1202), and links to the Legendary's prices and its other Uniques.
 */
export function AboutUnique({
  u,
  item,
  name,
  set,
  setLabel,
  uniqueWord,
  legendaryWord,
  origin,
  lang,
  locale,
  others,
}: {
  u: ArchiveUnique
  item: string
  name: string
  set: string
  setLabel: string
  uniqueWord: string
  legendaryWord: string
  origin: CopyOrigin | null
  lang: LangCode
  locale: string
  others: string
}) {
  const pw = plusWords(lang)
  const market = useMarketPath(u.item_kind, item, lang)
  const trades = u.history.filter((e) => (e.event === 'sold' && e.sale_state !== 'undone') || e.event === 'traded')
  const lastTrade = trades.length ? trades[trades.length - 1].at : null
  const type = itemType(item, u.item_kind)
  const held = u.item.held
  const trading = u.status === 'burned' ? null : origin === 'commissioned' ? pw.neverTradable : u.tradable ? pw.tradable : pw.notYet
  const rows: { k: string; label: string; value: ReactNode; sub?: string }[] = [
    { k: 'rarity', label: pw.rarity, value: uniqueWord, sub: `${legendaryWord}: ${name}` },
    { k: 'type', label: pw.type, value: pw.types[type] },
    ...(set ? [{ k: 'set', label: setLabel, value: set }] : []),
    {
      k: 'supply',
      label: pw.supply,
      value: fmt(u.item.minted, locale),
      sub: typeof held === 'number' && held !== u.item.minted ? pw.inCirculation(fmt(held, locale)) : undefined,
    },
    { k: 'last', label: pw.lastTraded, value: lastTrade ? dayText(lastTrade, locale) : pw.never },
    ...(trading ? [{ k: 'trade', label: pw.trading, value: trading, sub: origin === 'commissioned' ? pw.commissionedNote : undefined }] : []),
  ]
  return (
    <section className={p.about} aria-labelledby="about-title">
      <h2 id="about-title" className={p.aboutHead}>
        {pw.more}
      </h2>
      <dl className={p.aboutList}>
        {rows.map((r) => (
          <div key={r.k} className={p.aboutRow}>
            <dt>{r.label}</dt>
            <dd>
              <b>{r.value}</b>
              {r.sub ? <span>{r.sub}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
      <div className={p.aboutLinks}>
        {market ? (
          <Link to={market} className={s.seeAll}>
            {pw.prices}
          </Link>
        ) : null}
        {u.item.serials.length > 1 ? (
          <Link to={`/archive/uniques?item=${encodeURIComponent(item)}`} className={s.seeAll}>
            {others}
          </Link>
        ) : null}
      </div>
    </section>
  )
}
