/**
 * The word guide and the paper guide in the other languages people search for them in (site-guides-l10n-1214): Spanish,
 * Brazilian Portuguese, French and Indonesian. Each language is its own chunk (i18n/pageTable) with its own 200 words,
 * picked for that language, not translated from the English ones. English and Russian are in the pages themselves.
 *
 * Texts may use <b>, and <paper> / <words> for a link to the other guide.
 */
import { pageTable } from '../i18n/pageTable'
import type { WordLevel } from './words'

export interface DealerText {
  players: string
  fewer: string
  more: string
  words: string
  hint: string
  deal: string
  pass: (n: number) => string
  look: string
  player: (n: number) => string
  imposter: string
  hintIs: (h: string) => string
  noHint: string
  keep: string
  hide: string
  ready: string
  start: (n: number) => string
  reveal: string
  was: (n: number) => string
  again: string
  change: string
}

export interface GuideLocale {
  hub: { title: string; lede: string }
  levels: WordLevel[]
  /** Two words that look and sound alike, for the version where the imposter gets a word too. */
  pairs: [string, string][]
  dealer: DealerText
  words: {
    title: string
    lede: string
    facts: { words: (n: number) => string; extra: (n: number) => string; hints: [string, string]; players: [string, string] }
    deal: [string, string]
    about: Record<WordLevel['id'], string>
    copy: (n: number) => string
    copied: string
    pairs: { title: string; text: string; copy: string }
    rules: { title: string; steps: string[]; more: string }
    good: { title: string; lead: string; checks: string[]; more: string[] }
  }
  paper: {
    title: string
    lede: string
    facts: [string, string][]
    get: string
    getNote: string
    /** public/print/<pdf>.pdf and the pictures of its pages (scripts/guides/make.mjs); `a4`: else US Letter. */
    pdf: string
    a4: boolean
    sheets: [string, string, string]
    how: { title: string; steps: string[]; alt: string; caption: string }
    wins: { title: string; list: string[] }
    tips: { title: string; list: string[] }
    deal: { title: string; text: string; more: string }
    print: { title: string; text: string }
    questions: { title: string; list: [string, string][] }
  }
}

/** The guides' words in `lang`, or null: that language's guide is in the page itself (English, Russian) or English. */
export const guideLocale = pageTable<GuideLocale | null>({ en: null, ru: null }, import.meta.glob<{ default: GuideLocale }>('./locales/*.ts'))
