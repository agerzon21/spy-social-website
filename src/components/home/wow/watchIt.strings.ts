import type { LangCode } from '../../../i18n'

/**
 * WatchIt's words. `title` is one sentence in two halves, each a list of short lines: on a wide screen the halves stand
 * either side of the video, on a phone they read as one title above it. Keep every line short (about 10 letters): each
 * half is set as big as its longest line lets it be. `lede` is one sentence per line. The play button's label, the credit and the YouTube note are the site's own
 * (home.creatorShort, all ten languages).
 */
export const en = {
  title: (name: string): [string[], string[]] => [['Can', name], ['spot', 'the', 'spy?']],
  lede: ['Three players.', 'One drawing.', 'One of them never saw the word.'],
  paid: 'Paid partnership',
  youtube: 'Watch on YouTube',
  player: 'Video player',
  resume: 'Play',
  pause: 'Pause',
  mute: 'Mute',
  unmute: 'Unmute',
  seek: 'Position in the video',
  full: 'Full screen',
  exitFull: 'Exit full screen',
  error: "The video didn't load.",
}

export const ru: typeof en = {
  title: (name) => [['Найдёт ли', name], ['шпиона?']],
  lede: ['Трое игроков.', 'Один рисунок.', 'Кто-то не знает слова.'],
  paid: 'Оплаченное партнёрство',
  youtube: 'Смотреть на YouTube',
  player: 'Видеоплеер',
  resume: 'Воспроизвести',
  pause: 'Пауза',
  mute: 'Выключить звук',
  unmute: 'Включить звук',
  seek: 'Позиция в видео',
  full: 'Во весь экран',
  exitFull: 'Выйти из полноэкранного режима',
  error: 'Видео не загрузилось.',
}

export const strings: Partial<Record<LangCode, typeof en>> & { en: typeof en } = { en, ru }
