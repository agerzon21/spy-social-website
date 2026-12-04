import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { FaCircleInfo } from 'react-icons/fa6'
import x from './explainer.module.css'

/** The page's side gutter: a tip never runs closer than this to the screen's edge (no sideways scroll on a phone). */
const GUTTER = 16

/**
 * A short explanation beside a heading (archive-home-explainer-1202): an (i) button that shows a small card of text.
 * A mouse opens it by pointing and it closes on leaving; a tap or a click pins it open until the next tap, Escape,
 * a tap elsewhere or the focus leaving; the keyboard opens it on focus. The card is placed by the button and kept
 * inside the screen (above the button when there is no room below), drawn over the page (a portal, so no card or row
 * clips it). The button is a disclosure: its name says what it explains, aria-expanded says whether it is open.
 *
 * With children (site-unique-explain-1203: the example's codename), the words themselves are the button, underlined
 * as the digits are, instead of the (i); the same card opens the same way.
 */
export function Tip({ label, text, className, children }: { label: string; text: string; className?: string; children?: ReactNode }) {
  const id = useId()
  const btn = useRef<HTMLButtonElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null)
  // A mouse leaving the button closes the card after a moment, so the pointer can move onto it (WCAG 1.4.13).
  const leaveTimer = useRef<number | null>(null)
  const stopLeave = () => {
    if (leaveTimer.current !== null) window.clearTimeout(leaveTimer.current)
    leaveTimer.current = null
  }
  const leaveSoon = () => {
    stopLeave()
    leaveTimer.current = window.setTimeout(() => setOpen(false), 140)
  }
  useEffect(() => stopLeave, [])

  const close = useCallback(() => {
    setOpen(false)
    setPinned(false)
  }, [])

  const place = useCallback(() => {
    const b = btn.current
    if (!b) return
    const r = b.getBoundingClientRect()
    const vw = document.documentElement.clientWidth
    const width = Math.min(320, vw - GUTTER * 2)
    const left = Math.min(Math.max(r.left + r.width / 2 - width / 2, GUTTER), vw - GUTTER - width)
    const h = card.current?.offsetHeight ?? 0
    const below = r.bottom + 8
    const top = h && below + h > window.innerHeight - 8 && r.top - 8 - h > 8 ? r.top - 8 - h : below
    setPos({ top, left, width })
  }, [])

  useLayoutEffect(() => {
    if (open) place()
  }, [open, place])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (btn.current?.contains(t) || card.current?.contains(t)) return
      close()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('scroll', place, { passive: true })
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('scroll', place)
      window.removeEventListener('resize', place)
    }
  }, [open, close, place])

  return (
    <>
      <button
        ref={btn}
        type="button"
        className={`${children ? x.tipText : x.tipBtn} ${open ? (children ? x.tipTextOpen : x.tipBtnOpen) : ''} ${className ?? ''}`}
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-describedby={open ? id : undefined}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') {
            stopLeave()
            setOpen(true)
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse' && !pinned) leaveSoon()
        }}
        onFocus={() => setOpen(true)}
        onBlur={(e) => {
          if (!card.current?.contains(e.relatedTarget as Node | null)) close()
        }}
        onClick={(e) => {
          // Its own tap only: never also the card or digit it sits in.
          e.stopPropagation()
          if (pinned) close()
          else {
            setPinned(true)
            setOpen(true)
          }
        }}
      >
        {children ?? <FaCircleInfo aria-hidden focusable={false} />}
      </button>
      {open && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={card}
              id={id}
              role="tooltip"
              className={x.tipCard}
              onPointerEnter={stopLeave}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse' && !pinned) leaveSoon()
              }}
              // Hidden for the first frame, until it is measured and placed.
              style={pos ? { top: pos.top, left: pos.left, width: pos.width } : { top: 0, left: 0, visibility: 'hidden' }}
            >
              {text}
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
