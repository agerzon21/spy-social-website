import type { LangCode } from '../../../i18n'

/**
 * How wide the poster's title is, in ems of the face that draws it (measured in Chrome, a little generous), so CSS can
 * set it exactly as wide as the screen: font-size = width / em (hero.module.css). `break` says after which word a phone
 * starts the second line. A title this table doesn't know (an edited translation) falls back to an estimate.
 */
const FIT: Partial<Record<LangCode, { title: string; break: number; em: [number, number]; whole: number }>> = {
  en: { title: 'Trust no one.', break: 1, em: [2.29, 2.97], whole: 5.46 },
  es: { title: 'Desconfía de todos.', break: 1, em: [4.04, 3.75], whole: 8 },
  fr: { title: 'Ne crois personne.', break: 2, em: [3.36, 4.09], whole: 7.66 },
  'pt-BR': { title: 'Desconfie de todos.', break: 1, em: [3.97, 3.75], whole: 7.93 },
  id: { title: 'Curigai semua.', break: 1, em: [2.9, 2.86], whole: 5.97 },
  ru: { title: 'Никому не верьте.', break: 1, em: [3.64, 4.6], whole: 8.45 },
  // Drawn by the device's own face: a little wider, in case.
  'zh-Hans': { title: '谁都别信。', break: 1, em: [5.1, 5.1], whole: 5.1 },
  hi: { title: 'किसी पर भरोसा नहीं।', break: 2, em: [3.6, 4.85], whole: 8.7 },
  ar: { title: 'لا ثقة بأحد.', break: 2, em: [2.2, 2.35], whole: 4.8 },
  bn: { title: 'কাউকে বিশ্বাস নয়।', break: 1, em: [3, 4.9], whole: 8.1 },
}

/** Rough ems per letter: Latin Big Shoulders is narrow, the other faces wider. */
const perLetter = (lang: LangCode) => (lang === 'zh-Hans' ? 1.02 : lang === 'ru' ? 0.6 : ['hi', 'bn', 'ar'].includes(lang) ? 0.62 : 0.47)

export interface TitleFit {
  lines: { text: string; em: number }[]
  whole: number
}

export function titleFit(lang: LangCode, title: string, mark: string): TitleFit {
  const known = FIT[lang]
  if (known && known.title === title + mark) {
    const words = title.split(' ')
    const lines = [words.slice(0, known.break).join(' '), words.slice(known.break).join(' ')].filter(Boolean)
    return { lines: lines.map((text, i) => ({ text, em: known.em[i] })), whole: known.whole }
  }
  const k = perLetter(lang)
  const words = title.split(' ')
  // The most even split into two lines.
  let best = words.length
  let gap = Infinity
  for (let i = 1; i < words.length; i++) {
    const d = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length)
    if (d < gap) [gap, best] = [d, i]
  }
  const lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')].filter(Boolean)
  return { lines: lines.map((text, i) => ({ text, em: (text.length + (i === lines.length - 1 ? 1 : 0)) * k })), whole: (title.length + 1) * k }
}
