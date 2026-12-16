import { useState } from 'react'
import { useLang, useT } from '../../../i18n'
import { strings } from './tongues.strings'
import { useInView } from './useReveal'
import wow from './wow.module.css'
import s from './tongues.module.css'

// The ten languages in their own names (the app's language picker).
const NAMES: [string, string][] = [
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

/** Ten languages: their names cross the screen in two slow lines, five to a line, the visitor's own in the accent colour. */
const Tongues = () => {
  const { lang } = useLang()
  const title = useT().home.langs
  const t = strings[lang] ?? strings.en
  // The visitor's own comes first, so it's on the screen when the lines set off.
  const names = [...NAMES.filter(([code]) => code === lang), ...NAMES.filter(([code]) => code !== lang)]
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
                  <span key={code} lang={code} dir={dirOf(code)} className={code === lang ? s.yours : undefined}>
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
        <button type="button" className={s.pause} onClick={() => setStopped((v) => !v)}>
          {stopped ? t.play : t.pause}
        </button>
      </div>
    </section>
  )
}

export default Tongues
