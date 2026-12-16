import type { LangCode } from '../../../i18n'

export const en = {
  /** What it is, in one line, then how it goes. The first sentence stands out. */
  what: 'The party game where one friend is the spy.',
  how: 'Everyone sees the same secret, except one of you. Ask questions or draw clues. Then vote.',
  facts: ['3 to 21 players', 'Free to play', 'No ads'],
  hint: 'One of them is the spy. Tap to accuse.',
}

export const ru: typeof en = {
  what: 'Игра для компании, где один из друзей\u00a0— шпион.',
  how: 'Секрет видят все, кроме одного. Задавайте вопросы или рисуйте подсказки, а потом голосуйте.',
  facts: ['От 3 до 21 игрока', 'Бесплатно', 'Без рекламы'],
  hint: 'Один из них\u00a0— шпион. Нажмите, чтобы обвинить.',
}

export const strings: Partial<Record<LangCode, typeof en>> & { en: typeof en } = { en, ru }
