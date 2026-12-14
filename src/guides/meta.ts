/**
 * The guides (site-guides-1214): free pages people can use without the app (word lists, printable rules, games for
 * three, a game for a video call). One table names them for everything that lists pages: the routes (App.tsx), the head
 * (components/SiteHead), the sitemap and the link previews (vite.config.ts) and the drawn files (scripts/prerender.mjs).
 * vercel.json's two /:guide rewrites name the same addresses: keep them in step.
 *
 * No imports here: vite.config.ts reads this file on its own (siteModule).
 *
 * `langs`: the languages the page is written in. Any other language shows the English page under the site's own header
 * and footer, with one line that says so, and its canonical address is the English one, so search engines never see the
 * same text ten times.
 */
export type GuideLang = 'en' | 'ru'
export type GuideKey = 'hub' | 'words' | 'paper' | 'call' | 'three' | 'browser'

export interface GuideMeta {
  key: GuideKey
  path: string
  langs: GuideLang[]
  /** Its route exists only once rooms open in browsers (LIVE.webPlayClosed off, Dec 21). */
  needsWebPlay?: boolean
  /** <title> (the site adds " · SpySocial"), the search description, and the card's title and line on /guides. */
  text: Partial<Record<GuideLang, { title: string; description: string; card: string; line: string }>>
}

export const GUIDES: GuideMeta[] = [
  {
    key: 'hub',
    path: '/guides',
    langs: ['en', 'ru'],
    text: {
      en: {
        title: 'Free Party Game Guides',
        description: 'Rules, word lists and printable sheets for party games with friends and family. Free, nothing to install.',
        card: 'Guides',
        line: '',
      },
      ru: {
        title: 'Игры для компании: правила и листы для печати',
        description: 'Правила, слова и листы для печати: игры для друзей и семьи. Бесплатно, ничего не нужно устанавливать.',
        card: 'Гиды',
        line: '',
      },
    },
  },
  {
    key: 'words',
    path: '/imposter-game-words',
    langs: ['en'],
    text: {
      en: {
        title: '200 Imposter Game Words You Can Also Draw',
        description: '200 words for the imposter game in three levels, with a hint for each group. Pass one phone around and it deals the word, so nobody sits out.',
        card: '200 words for the imposter game',
        line: 'Three levels, a hint for every group, and a dealer that runs on one phone.',
      },
    },
  },
  {
    key: 'paper',
    path: '/imposter-drawing-game',
    langs: ['en', 'ru'],
    text: {
      en: {
        title: 'Imposter Drawing Game: Rules and Printable',
        description: 'Everybody draws the same secret word on one sheet. One of you never saw it. Full rules, word list and a free 3-page PDF to print.',
        card: 'The imposter drawing game, on paper',
        line: 'One sheet, one pen each, one person who has no idea. Rules and a free PDF.',
      },
      ru: {
        title: 'Игра «Шпион» на бумаге: правила и карточки',
        description: 'Все рисуют одно секретное слово на одном листе, а шпион его не знает. Правила, слова и карточки для печати: бесплатный PDF, 3 страницы.',
        card: 'Игра «Шпион» на бумаге',
        line: 'Один лист, у каждого ручка, и кто-то один не знает слова. Правила и PDF с карточками.',
      },
    },
  },
  {
    key: 'three',
    path: '/games-for-3-players',
    langs: ['en', 'ru'],
    text: {
      en: {
        title: '10 Games for 3 People, With Full Rules',
        description: 'Ten games that really work with exactly three people: nothing to buy, short full rules, sorted by what you have at hand.',
        card: '10 games for exactly 3 people',
        line: 'Nothing to buy, full rules, sorted by what you have at hand.',
      },
      ru: {
        title: '10 игр для троих дома: простые правила',
        description: 'Десять игр, в которые хорошо играть именно втроём: без ничего, с бумагой и ручкой, с кубиком или картами. Короткие полные правила.',
        card: '10 игр для троих',
        line: 'Без ничего, с бумагой и ручкой, с кубиком или картами. Полные правила.',
      },
    },
  },
  {
    key: 'call',
    path: '/games-for-video-calls',
    langs: ['en'],
    text: {
      en: {
        title: 'A 10-Minute Game for FaceTime and Zoom',
        description: 'A free game for a family video call: paper, pens and one person who is bluffing. Minute-by-minute plan, messages to copy and words.',
        card: 'A 10-minute game for a video call',
        line: 'Paper, pens, one bluffer. With the messages ready to copy.',
      },
    },
  },
  {
    key: 'browser',
    path: '/play-spy-sketch-online',
    langs: ['en'],
    needsWebPlay: true,
    text: {
      en: {
        title: 'Drawing Imposter Game Online, No Download',
        description: 'Play a drawing imposter game with friends in your browser: open a private room, share the code, draw on one board. Free, from 3 players.',
        card: 'Play it online, in your browser',
        line: 'Open a room, share the code, draw on one board. Nothing to download.',
      },
    },
  },
]

/** The guides whose route is on: all of them, the browser one only once rooms open in browsers. */
export const guidesOn = (webPlayClosed: boolean): GuideMeta[] => GUIDES.filter((g) => !g.needsWebPlay || !webPlayClosed)

/** The language a guide shows a visitor whose site is in `lang`. */
export const guideLang = (guide: GuideMeta, lang: string): GuideLang => (guide.langs.includes(lang as GuideLang) ? (lang as GuideLang) : 'en')

export const guideText = (guide: GuideMeta, lang: string) => guide.text[guideLang(guide, lang)] ?? guide.text.en!

/** A guide's link-preview card (public/images/share, scripts/guides/make.mjs). */
export const guideCard = (guide: GuideMeta, lang: string) => `/images/share/guide-${guide.key}-${guideLang(guide, lang)}.jpg`

/** The day the guides went up, for search engines (the structured data): set it to the day of the push. */
export const GUIDES_DAY = '2026-12-15'

/** The footer's link to /guides. */
export const GUIDES_LABEL: Record<string, string> = {
  en: 'Guides',
  es: 'Guías',
  ru: 'Гиды по играм',
  'zh-Hans': '游戏指南',
  hi: 'गाइड',
  ar: 'أدلة الألعاب',
  fr: 'Guides de jeux',
  bn: 'গাইড',
  'pt-BR': 'Guias',
  id: 'Panduan',
}

/** The one line over an English guide, in the visitor's language (Russian: only on the guides with no Russian text). */
export const ENGLISH_GUIDE: Record<string, string> = {
  es: 'Esta guía está en inglés.',
  ru: 'Этот гид пока только на английском.',
  'zh-Hans': '本指南为英文。',
  hi: 'यह गाइड अंग्रेज़ी में है।',
  ar: 'هذا الدليل باللغة الإنجليزية.',
  fr: 'Ce guide est en anglais.',
  bn: 'এই গাইডটি ইংরেজিতে।',
  'pt-BR': 'Este guia está em inglês.',
  id: 'Panduan ini berbahasa Inggris.',
}
