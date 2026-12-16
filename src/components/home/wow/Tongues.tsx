import { useRef, useState } from 'react'
import { useLang, useT, type LangCode } from '../../../i18n'
import { homeTable } from './homeStrings'
import { useInView } from './useReveal'
import wow from './wow.module.css'
import s from './tongues.module.css'

// The ten languages in their own names (the app's language picker).
const NAMES: [LangCode, string][] = [
  ['en', 'English'],
  ['hi', 'हिन्दी'],
  ['es', 'Español'],
  ['ru', 'Русский'],
  ['fr', 'Français'],
  ['pt-BR', 'Português'],
  ['zh-Hans', '简体中文'],
  ['ar', 'العربية'],
  ['id', 'Bahasa Indonesia'],
  ['bn', 'বাংলা'],
]
const dirOf = (lang: string) => (lang === 'ar' ? 'rtl' : 'ltr')

/**
 * Ten languages: their names cross the screen in two slow lines, five to a line, the visitor's own in the accent colour. A
 * tap on a name turns the page into that language (the same switch as the header's menu, which is the one for keyboards).
 */
const Tongues = () => {
  const { lang, setLang } = useLang()
  const title = useT().home.langs
  const t = homeTable(lang).tongues
  // The visitor's own comes first, so it's on the screen when the lines set off.
  // A tap here leaves the names where they are: only the colour moves.
  const tapped = useRef<LangCode | null>(null)
  const first = useRef(lang)
  if (tapped.current !== lang) first.current = lang
  const names = [...NAMES.filter(([code]) => code === first.current), ...NAMES.filter(([code]) => code !== first.current)]
  const turn = (code: LangCode) => {
    if (code === lang) return
    tapped.current = code
    void setLang(code)
  }
  const [ref, seen] = useInView<HTMLDivElement>(0, false)
  const [stopped, setStopped] = useState(false)

  return (
    <section className={s.section} aria-labelledby="lang-title">
      <div className={`${wow.wide} ${s.head}`}>
        <h2 id="lang-title" className={`${wow.title} ${s.title}`}>
          {title.title}
        </h2>
        <p className={`${wow.lede} ${s.line}`}>{t.line}</p>
      </div>
      {/* The names once, for screen readers; the moving lines below are the same ten, drawn. */}
      <ul className={s.read} aria-label={title.listLabel}>
        {names.map(([code, name]) => (
          <li key={code} lang={code} dir={dirOf(code)}>
            {name}
          </li>
        ))}
      </ul>
      <div ref={ref} className={s.lines} data-run={seen && !stopped ? '' : undefined} dir="ltr">
        {[names.slice(0, 5), names.slice(5)].map((row, i) => (
          <div key={i} className={s.track} aria-hidden="true">
            {[0, 1].map((copy) => (
              <div key={copy} className={s.names}>
                {row.map(([code, name]) => (
                  <span key={code} lang={code} dir={dirOf(code)} className={code === lang ? s.yours : undefined} onClick={() => turn(code)}>
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
        <button type="button" className={s.pause} onClick={() => setStopped((v) => !v)} aria-label={stopped ? t.play : t.pause} title={stopped ? t.play : t.pause}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d={stopped ? 'M6 3.5v13l10.5-6.5z' : 'M5.5 4h3v12h-3zM11.5 4h3v12h-3z'} fill="currentColor" />
          </svg>
        </button>
      </div>
    </section>
  )
}

export default Tongues
