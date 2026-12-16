import { useEffect, useRef, useState } from 'react'

/** True on a device that asks for less motion (false on the server and until the page wakes up). */
export const useReducedMotion = (): boolean => {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)')
    const read = () => setReduced(q.matches)
    read()
    q.addEventListener('change', read)
    return () => q.removeEventListener('change', read)
  }, [])
  return reduced
}

/** Is the element on screen? `once` keeps the first yes. */
export const useInView = <T extends Element>(threshold = 0.25, once = true) => {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting)
        if (e.isIntersecting && once) io.disconnect()
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, once])
  return [ref, inView] as const
}

/**
 * Wow's scroll reveal: put the ref on a section; every `.reveal` (wow.module.css) inside it that's still below the
 * screen waits (data-wait) and rises when it arrives. `--i` on an element staggers it.
 */
export const useReveal = <T extends HTMLElement>(selector: string) => {
  const ref = useRef<T>(null)
  useEffect(() => {
    const root = ref.current
    if (!root || typeof IntersectionObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const waiting = [...root.querySelectorAll<HTMLElement>(selector)].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.95)
    waiting.forEach((el) => el.setAttribute('data-wait', ''))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.removeAttribute('data-wait')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    waiting.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      waiting.forEach((el) => el.removeAttribute('data-wait'))
    }
  }, [selector])
  return ref
}
