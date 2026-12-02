import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { FaCircleInfo } from 'react-icons/fa6'
import s from './market.module.css'

/**
 * A word on the Market that says more (market-info-1202, owner Dec 2: "anything that makes sense for users to hover over
 * and learn more about"): the label itself is the button, a dotted underline and a small (i) after it. A mouse opens
 * the note on hover; a tap or a click pins it open until a tap elsewhere, Escape or another tap; keyboard focus opens it
 * too. The note is the button's description (aria-describedby), so a screen reader hears it with the label, open or
 * not. It sits in a fixed layer clamped to the window (a table's box or a narrow phone never cuts it off), below the
 * label, or above it when there is no room below. Never inside a link (a button can't sit in one).
 */
export function InfoTip({ children, tip, className = '' }: { children: ReactNode; tip: ReactNode; className?: string }) {
  const id = useId()
  const btn = useRef<HTMLButtonElement>(null)
  const pop = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null)
  const timer = useRef<number | undefined>(undefined)
  // The note lives in <body> (a11y review 1202): inside a <th>, <dt> or <h2> its words would join that label's name.
  // Drawn after the first paint, so the prerender (no document) leaves it out.
  const [host, setHost] = useState<HTMLElement | null>(null)
  useEffect(() => setHost(document.body), [])

  const close = useCallback(() => {
    window.clearTimeout(timer.current)
    setOpen(false)
    setPinned(false)
  }, [])
  const show = () => {
    window.clearTimeout(timer.current)
    setOpen(true)
  }
  const later = () => {
    if (pinned) return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(false), 140)
  }

  // Place it once it's drawn (its own size), and keep it in the window: 12 px from each side.
  useLayoutEffect(() => {
    if (!open) {
      setPos(null)
      return
    }
    const place = () => {
      const b = btn.current?.getBoundingClientRect()
      const p = pop.current
      if (!b || !p) return
      const vw = document.documentElement.clientWidth
      const vh = window.innerHeight
      const w = p.offsetWidth
      const h = p.offsetHeight
      const rtl = getComputedStyle(btn.current as Element).direction === 'rtl'
      let left = rtl ? b.right - w : b.left
      left = Math.max(12, Math.min(left, vw - w - 12))
      const below = b.bottom + 8
      const top = below + h > vh - 8 && b.top - 8 - h > 8 ? b.top - 8 - h : below
      setPos({ left, top })
    }
    place()
    // A page that scrolls or resizes under an open note: it closes (a fixed note would float away from its word).
    const away = () => close()
    window.addEventListener('scroll', away, { passive: true, capture: true })
    window.addEventListener('resize', away)
    return () => {
      window.removeEventListener('scroll', away, { capture: true } as EventListenerOptions)
      window.removeEventListener('resize', away)
    }
  }, [open, close])

  // A pinned note: a tap anywhere else, or Escape, closes it.
  useEffect(() => {
    if (!open) return
    const outside = (e: PointerEvent) => {
      const t = e.target as Node
      if (btn.current?.contains(t) || pop.current?.contains(t)) return
      close()
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', key)
    }
  }, [open, close])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const note = (
    <span
      ref={pop}
      id={id}
      role="tooltip"
      className={s.tipPop}
      hidden={!open}
      style={pos ? { left: pos.left, top: pos.top } : { visibility: 'hidden', left: 0, top: 0 }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && later()}
    >
      {tip}
    </span>
  )

  return (
    <span className={`${s.tipWrap} ${className}`}>
      <button
        ref={btn}
        type="button"
        className={s.tipBtn}
        aria-describedby={id}
        aria-expanded={open}
        onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && later()}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && show()}
        onBlur={(e) => {
          // Focus leaving the word (and its note) closes it, pinned or not (a11y review 1202).
          const to = e.relatedTarget as Node | null
          if (to && pop.current?.contains(to)) return
          close()
        }}
        onClick={() => {
          if (pinned) close()
          else {
            setPinned(true)
            show()
          }
        }}
      >
        <span className={s.tipLabel}>{children}</span>
        <FaCircleInfo className={s.tipIcon} aria-hidden focusable={false} />
      </button>
      {host ? createPortal(note, host) : null}
    </span>
  )
}
