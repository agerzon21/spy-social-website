import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import poster from '../../../assets/home/wow/levvis-poster.webp'
import { useLang, useT } from '../../../i18n'
import { rich } from '../../../i18n/rich'
import { LIVE, creatorShortLive } from '../../../lib/legalRelease'
import { useReveal } from './useReveal'
import { homeTable } from './homeStrings'
import s from './watchIt.module.css'
import w from './wow.module.css'

/**
 * Our own copy of the creator's video (whole, uncut, 9:16). The agreement lets us host it until Wed Jan 6, 2027, 12:00
 * ET; from that moment the section shows the YouTube player instead, by itself, even on a page left open. The file in
 * public/video has to be deleted (and the site deployed) by then too: the switch only stops showing it.
 */
export const OUR_COPY_UNTIL = Date.UTC(2027, 0, 6, 17, 0)
const VIDEO = '/video/levvis-spy-sketch.90a386c8.mp4'
const LENGTH = 166.65
const HIDE_AFTER = 2000

const watchDeadline = (changed: () => void) => {
  let timer = 0
  // setTimeout can't wait longer than 2^31 ms (24.8 days): wait in steps.
  const wait = () => {
    const left = OUR_COPY_UNTIL - Date.now()
    if (left > 0) timer = window.setTimeout(() => (changed(), wait()), Math.min(left + 50, 2 ** 31 - 1))
  }
  wait()
  return () => clearTimeout(timer)
}
const ourCopyNow = () => Date.now() < OUR_COPY_UNTIL
/** May we still show our own copy? True in the built HTML; the visitor's clock decides as soon as the page wakes up. */
const useOurCopy = () => useSyncExternalStore(watchDeadline, ourCopyNow, () => true)

const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`

const ICONS = {
  play: 'M7 4.5v15l12.5-7.5z',
  pause: 'M6.5 5h4v14h-4zM13.5 5h4v14h-4z',
  sound: 'M4 9.5v5h3.5L12 19V5L7.5 9.5zM14.5 8.6a4.6 4.6 0 0 1 0 6.8l1.1 1.2a6.2 6.2 0 0 0 0-9.2zM17 6a8.2 8.2 0 0 1 0 12l1.1 1.2a9.9 9.9 0 0 0 0-14.4z',
  muted: 'M4 9.5v5h3.5L12 19V5L7.5 9.5zM21 9.9 19.1 8 17 10.1 14.9 8 13 9.9l2.1 2.1-2.1 2.1 1.9 1.9 2.1-2.1 2.1 2.1 1.9-1.9-2.1-2.1z',
  full: 'M5 5h6v2H7v4H5zM13 5h6v6h-2V7h-4zM5 13h2v4h4v2H5zM17 13h2v6h-6v-2h4z',
  exit: 'M9 5h2v6H5V9h4zM13 5h2v4h4v2h-6zM5 13h6v6H9v-4H5zM13 13h6v2h-4v4h-2z',
}
const Icon = ({ name }: { name: keyof typeof ICONS }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="currentColor" d={ICONS[name]} />
  </svg>
)

/** The picture that stands in for the video, whole; its orange button sits low, clear of his face. */
const Poster = ({ label, busy, onPlay }: { label: string; busy?: boolean; onPlay: () => void }) => (
  <button type="button" className={s.poster} onClick={onPlay} aria-label={label} aria-busy={busy || undefined}>
    <img src={poster} alt="" width={720} height={1280} loading="lazy" decoding="async" />
    <span className={s.play} data-busy={busy || undefined}>
      <Icon name="play" />
      <span>{clock(LENGTH)}</span>
    </span>
  </button>
)

// iPhone's Safari has no full screen for an element, only its own player for a <video>.
type AppleVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void; webkitDisplayingFullscreen?: boolean }

/** 'idle': the poster, nothing loaded. 'loading': pressed, no picture yet. 'on': the video is in the frame. */
type Phase = 'idle' | 'loading' | 'on' | 'error'

const OurPlayer = ({ label, youtube, onLights }: { label: string; youtube: string; onLights: (down: boolean) => void }) => {
  const { lang } = useLang()
  const t = homeTable(lang).watchIt
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<AppleVideo>(null)
  const toggleButton = useRef<HTMLButtonElement>(null)
  const hideTimer = useRef(0)
  const [phase, setPhase] = useState<Phase>('idle')
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [full, setFull] = useState(false)
  const [time, setTime] = useState(0)
  const [touched, setTouched] = useState(false)
  const bar = phase === 'on' && (touched || !playing)

  /** Controls up, and away again two seconds after the last touch. */
  const wake = useCallback(() => {
    setTouched(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setTouched(false), HIDE_AFTER)
  }, [])
  useEffect(() => () => clearTimeout(hideTimer.current), [])

  useEffect(() => onLights(playing && phase === 'on'), [playing, phase, onLights])

  const play = useCallback(() => {
    video.current?.play().catch((e: unknown) => {
      // Paused again before it began, or the browser wants another press: the poster's button is back. The rest is a real error.
      const name = (e as DOMException)?.name
      setPhase((p) => (name === 'AbortError' || name === 'NotAllowedError' ? (p === 'loading' ? 'idle' : p) : 'error'))
    })
  }, [])

  const toggle = useCallback(() => {
    const v = video.current
    if (!v) return
    if (v.paused) play()
    else v.pause()
    wake()
  }, [play, wake])

  const seek = useCallback((to: number) => {
    const v = video.current
    if (!v) return
    v.currentTime = Math.min(Math.max(to, 0), (v.duration || LENGTH) - 0.1)
    setTime(v.currentTime)
    wake()
  }, [wake])

  const toggleMute = useCallback(() => {
    if (video.current) video.current.muted = !video.current.muted
    wake()
  }, [wake])

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {})
    else if (box.current?.requestFullscreen) box.current.requestFullscreen().catch(() => {})
    else {
      // An iPhone gives full screen to the video itself, and throws while the video has no picture yet.
      try { video.current?.webkitEnterFullscreen?.() } catch { /* the video plays on in the page */ }
    }
    wake()
  }, [wake])

  useEffect(() => {
    const read = () => setFull(!!box.current && document.fullscreenElement === box.current)
    document.addEventListener('fullscreenchange', read)
    return () => document.removeEventListener('fullscreenchange', read)
  }, [])

  // Scrolled well past (a quarter of a screen beyond the edge): the video pauses.
  useEffect(() => {
    const el = box.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([e]) => {
        const v = video.current
        if (!v || e.isIntersecting || v.webkitDisplayingFullscreen || document.pictureInPictureElement === v) return
        v.pause()
      },
      { rootMargin: '25% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // The pressed poster is gone once the video is in: the keyboard goes on from the pause button.
  useEffect(() => {
    if (phase === 'on' && (document.activeElement === document.body || !document.activeElement)) toggleButton.current?.focus({ preventScroll: true })
  }, [phase])

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (phase !== 'on' || e.ctrlKey || e.metaKey || e.altKey) return
    wake()
    const v = video.current!
    const onButton = (e.target as HTMLElement).tagName === 'BUTTON'
    const act: Record<string, (() => void) | undefined> = {
      ' ': onButton ? undefined : toggle, // a focused button answers space itself
      k: toggle,
      ArrowLeft: () => seek(v.currentTime - 5),
      ArrowRight: () => seek(v.currentTime + 5),
      ArrowUp: () => void (v.volume = Math.min(1, v.volume + 0.1)),
      ArrowDown: () => void (v.volume = Math.max(0, v.volume - 0.1)),
      m: toggleMute,
      f: toggleFull,
    }
    const run = act[e.key.length === 1 ? e.key.toLowerCase() : e.key]
    if (!run) return
    e.preventDefault()
    run()
  }

  const ended = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {})
    if (video.current) video.current.currentTime = 0
    // The bar goes: keep the keyboard's place in the player.
    if (box.current?.contains(document.activeElement)) box.current.focus({ preventScroll: true })
    setTime(0)
    setPhase('idle')
  }

  return (
    <div
      ref={box}
      className={s.player}
      data-bar={bar || undefined}
      data-full={full || undefined}
      role="group"
      aria-label={t.player}
      tabIndex={-1}
      onKeyDown={onKey}
      onPointerMove={phase === 'on' ? wake : undefined}
    >
      <video
        ref={video}
        src={VIDEO}
        preload="none"
        playsInline
        width={720}
        height={1280}
        aria-label={label}
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onPlaying={() => {
          setPhase('on')
          wake()
        }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onEnded={ended}
        onError={() => setPhase('error')}
      />
      {(phase === 'idle' || phase === 'loading') && (
        <Poster
          label={label}
          busy={phase === 'loading'}
          onPlay={() => {
            setPhase('loading')
            play()
          }}
        />
      )}
      {phase === 'error' && (
        <div className={s.failed}>
          <img src={poster} alt="" width={720} height={1280} />
          <p role="alert">
            {t.error}{' '}
            <a href={youtube} target="_blank" rel="noopener noreferrer">
              {t.youtube}
            </a>
          </p>
        </div>
      )}
      {phase === 'on' && (
        // A video's line runs left to right in every language.
        <div className={s.bar} dir="ltr" onFocus={wake}>
          <input
            type="range"
            className={s.line}
            min={0}
            max={LENGTH}
            step={0.1}
            value={time}
            style={{ '--p': time / LENGTH } as CSSProperties}
            aria-label={t.seek}
            aria-valuetext={`${clock(time)} / ${clock(LENGTH)}`}
            onChange={(e) => seek(Number(e.target.value))}
          />
          <button ref={toggleButton} type="button" onClick={toggle} aria-label={playing ? t.pause : t.resume}>
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
          <button type="button" onClick={toggleMute} aria-label={muted ? t.unmute : t.mute}>
            <Icon name={muted ? 'muted' : 'sound'} />
          </button>
          <span className={s.time} aria-hidden="true">
            {clock(time)} <i>/ {clock(LENGTH)}</i>
          </span>
          <button type="button" onClick={toggleFull} aria-label={full ? t.exitFull : t.full}>
            <Icon name={full ? 'exit' : 'full'} />
          </button>
        </div>
      )}
    </div>
  )
}

/** After OUR_COPY_UNTIL: YouTube's privacy-enhanced player behind the same poster; nothing loads from YouTube before the press. */
const YouTubePlayer = ({ label, title }: { label: string; title: string }) => {
  const [playing, setPlaying] = useState(false)
  return (
    <div className={s.player}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${LIVE.creatorShort.youtubeId}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <Poster label={label} onPlay={() => setPlaying(true)} />
      )}
    </div>
  )
}

/** The title's face by script: ems one letter takes (--cw, so the longest line fills its column and never breaks) and the line height (--lh). */
const LATIN = [0.45, 0.88]
const FACE: Partial<Record<string, number[]>> = { es: [0.485, 1], fr: [0.47, 1], 'pt-BR': [0.48, 1], id: [0.52, 0.88], ru: [0.6, 1.1], 'zh-Hans': [1.02, 1.12], hi: [0.66, 1.28], bn: [0.66, 1.28], ar: [0.6, 1.28] }

/**
 * The creator's video as a film on a screen in a dark room: the whole 9:16 picture, the title either side of it on a wide
 * screen, and the room's lights going down while it plays. Nothing of ours or YouTube's is ever laid over his face; the
 * credit and "Paid partnership" always stand beside or under the frame.
 */
const WatchIt = () => {
  const t = useT().home.creatorShort
  const { lang } = useLang()
  const own = homeTable(lang).watchIt
  const ours = useOurCopy()
  const [dark, setDark] = useState(false)
  const section = useReveal<HTMLElement>(`.${w.reveal}`)
  if (!creatorShortLive(LIVE)) return null

  const { youtubeId, creator, channelUrl } = LIVE.creatorShort
  const youtube = `https://www.youtube.com/shorts/${youtubeId}`
  const [start, end] = own.title(creator)
  const [cw, lh] = FACE[lang] ?? LATIN
  // --n, the longest line's letters, and --l, the lines: of the whole title (tablet), and of each half (--hn, --hl: on a
  // computer each is as big as its own column takes).
  const letters = (lines: string[]) => Math.max(...lines.map((line) => [...line].length))
  const fit = (lines: string[]) => ({ '--hn': letters(lines), '--hl': lines.length }) as CSSProperties
  const half = (lines: string[]) => lines.map((line, i) => <span key={i}>{line} </span>)

  return (
    <section
      ref={section}
      className={`${w.section} ${w.deep} ${s.section}`}
      aria-labelledby="watch-title"
      data-dark={(ours && dark) || undefined}
      style={{ '--n': letters([...start, ...end]), '--l': start.length + end.length, '--cw': cw, '--lh': lh } as CSSProperties}
    >
      <div className={`${w.wide} ${s.stage}`}>
        <h2 id="watch-title" className={`${w.title} ${s.title}`}>
          <span className={s.start} style={fit(start)}>
            <span className={`${s.words} ${w.reveal}`}>{half(start)}</span>
          </span>
          <span className={s.end} style={fit(end)} data-tall={end.length > 2 || undefined}>
            <span className={`${s.words} ${w.reveal}`}>{half(end)}</span>
          </span>
        </h2>
        <div className={s.screen}>
          <div className={s.light} aria-hidden="true" />
          {ours ? <OurPlayer label={t.play(creator)} youtube={youtube} onLights={setDark} /> : <YouTubePlayer label={t.play(creator)} title={t.title(creator)} />}
        </div>
        <p className={s.lede}>{half(own.lede)}</p>
        <div className={s.credit}>
          <p className={s.paid}>{own.paid}</p>
          <p className={s.by}>
            <span>
              {rich(t.credit(creator), {
                link: (c) => (
                  <a href={channelUrl} target="_blank" rel="noopener noreferrer">
                    {c}
                  </a>
                ),
              })}
            </span>
            <a href={youtube} target="_blank" rel="noopener noreferrer">
              {own.youtube}
            </a>
          </p>
          {!ours && <p className={s.consent}>{rich(t.consent, { link: (c) => <Link to="/privacy">{c}</Link> })}</p>}
        </div>
      </div>
    </section>
  )
}

export default WatchIt
