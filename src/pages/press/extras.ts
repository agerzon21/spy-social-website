/**
 * The press page's release text and review-access words (press-page-1205): English and Russian are written out; the
 * other eight languages show the English (a press release is for the outlets' own language, English first). Facts only
 * from ./strings and the store text; no version number, no date.
 */
import type { LangCode } from '../../i18n'

export interface PressExtras {
  release: {
    eyebrow: string
    title: string
    sub: string
    headline: string
    /** Paragraphs; `prices` is the formatted Monthly, Yearly and Lifetime US prices; <email/> the press address. */
    body: (prices: { month: string; year: string; life: string }) => string[]
    contact: string
  }
  review: { title: string; text: string }
  kit: { fullTitle: string; fullSub: string; file: (what: string, format: string) => string; zip: string; zipSub: string; zipFormat: string }
}

const en: PressExtras = {
  release: {
    eyebrow: 'Press release',
    title: 'Plain-text release',
    sub: 'Free to copy into an article or a post.',
    headline: 'SpySocial: a free party game of bluffing and deduction, for iPhone and Android',
    body: ({ month, year, life }) => [
      'SpySocial is a free party game of bluffing and deduction for 3 to 21 players, each on their own phone or tablet. Everyone knows the secret except the spies, and the table has to find them.',
      'It has two modes. In Spy Talk the secret is a location, and players take turns asking and answering questions, typed or dictated with the mic. In Spy Sketch the secret is a word, drawn turn by turn on one shared board while the spies fake along. Then the table votes.',
      'Friends play in a private room of up to 21 players, joined by QR code, invite link or room code, or at a Play Online table of 4 or 8, where strangers see each other as Agent colors, not by name. New players start with a guided tutorial. iPhone, iPad and Android players play together, in 10 languages: English, Spanish, Russian, French, Brazilian Portuguese, Indonesian, Hindi, Bengali, Arabic and Simplified Chinese.',
      `SpySocial is free to download and play, with no ads, for ages 13 and up. The only thing sold is an optional membership: Monthly at ${month} a month, Yearly at ${year} a year, or Lifetime at ${life}, paid once (US prices).`,
      'SpySocial is on the App Store and Google Play. More at www.spysocial.app. Press: <email/>.',
    ],
    contact: 'Press contact: <email/>',
  },
  review: {
    title: 'Review access',
    text: 'Reviewers can have a Lifetime membership, which unlocks every premium pack. Email <email/> with “Press” in the subject and the name of your outlet, and we will send a code to redeem in the app. Android is the same app from Google Play: there is no separate APK or beta build.',
  },
  kit: {
    fullTitle: 'Full-size screenshots',
    fullSub: 'The English store screenshots at full size (1320 × 2868 JPG), for articles and videos. The ZIP has these, the logos, the icon and the banner in one file.',
    file: (what, format) => `${what}, ${format}`,
    zip: 'Everything in one ZIP',
    zipSub: 'Logos, icon, banner and the six full-size screenshots.',
    zipFormat: 'ZIP · 3 MB',
  },
}

const ru: PressExtras = {
  release: {
    eyebrow: 'Пресс-релиз',
    title: 'Пресс-релиз текстом',
    sub: 'Можно скопировать в статью или пост.',
    headline: 'SpySocial: бесплатная игра для компании на блеф и дедукцию для iPhone и Android',
    body: ({ month, year, life }) => [
      'SpySocial — бесплатная игра для компании на блеф и дедукцию для 3–21 игрока, у каждого свой телефон или планшет. Загаданное знают все, кроме шпионов, и столу нужно их найти.',
      'В игре два режима. В Spy Talk загадано место, и игроки по очереди задают вопросы и отвечают на них, печатая или диктуя в микрофон. В Spy Sketch загадано слово, и игроки по очереди рисуют его на общей доске, а шпионы делают вид, что тоже знают. Потом стол голосует.',
      'Друзья играют в частной комнате до 21 человека (вход по QR-коду, ссылке-приглашению или коду комнаты) или за столом «Играть онлайн» на 4 или 8 мест, где незнакомцы видны как «Агент» какого-то цвета, а не по имени. Новичков встречает обучение с подсказками. Игроки на iPhone, iPad и Android играют вместе, на 10 языках: английском, испанском, русском, французском, бразильском португальском, индонезийском, хинди, бенгальском, арабском и упрощённом китайском.',
      `SpySocial можно скачать и играть бесплатно, без рекламы, с 13 лет. Продаётся только необязательная подписка: Monthly за ${month} в месяц, Yearly за ${year} в год или Lifetime за ${life} один раз (цены для США).`,
      'SpySocial есть в App Store и Google Play. Подробнее: www.spysocial.app. Для прессы: <email/>.',
    ],
    contact: 'Для прессы: <email/>',
  },
  review: {
    title: 'Доступ для обзора',
    text: 'Рецензентам мы даём подписку Lifetime: она открывает все премиум-наборы. Напишите на <email/> с темой «Press» и названием издания, и мы пришлём код для активации в приложении. На Android то же приложение из Google Play: отдельного APK или бета-сборки нет.',
  },
  kit: {
    fullTitle: 'Скриншоты в полном размере',
    fullSub: 'Английские скриншоты из магазинов в полном размере (JPG, 1320 × 2868) для статей и видео. В ZIP — они же, логотипы, значок и баннер одним файлом.',
    file: (what, format) => `${what}, ${format}`,
    zip: 'Всё одним ZIP-файлом',
    zipSub: 'Логотипы, значок, баннер и шесть скриншотов в полном размере.',
    zipFormat: 'ZIP · 3 МБ',
  },
}

export const pressExtras = (lang: LangCode): PressExtras => (lang === 'ru' ? ru : en)
