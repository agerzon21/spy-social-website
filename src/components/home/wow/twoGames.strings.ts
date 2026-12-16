import type { LangCode } from '../../../i18n'

/** The games' names and the agents' names come from the site's own table (home.how, home.who.agents). */
export const en = {
  title: 'Two games,',
  mark: 'one liar.',
  sketch: {
    line: "Four people drew this. One of them didn't know what it was.",
    ask: 'Which one is the spy?',
    /** The secret word, on the label over the drawing. */
    word: 'Snail',
    right: 'Caught!',
    wrong: (agent: string) => `Not ${agent}.`,
    truth: (spy: string) => `It was a snail. ${spy} gave it wheels.`,
    /** The badge on the spy's card. */
    spy: 'Spy',
    again: 'Draw it again',
    /** The drawing for a screen reader, without giving the word away. */
    alt: (a: { coral: string; teal: string; lilac: string; blue: string }) =>
      `A drawing made by four players. ${a.coral} drew a big spiral. ${a.teal} drew a long low body with a raised head. ${a.lilac} drew two wheels and a puff of smoke. ${a.blue} drew two eyes on stalks and a smile.`,
  },
  talk: {
    line: 'Everyone knows the place but one. Listen for the bluff.',
    question: 'How long do people usually stay?',
    /** Two short lines. */
    answer: 'Some of them?\nAll day.',
    doubt: 'That fits anywhere.',
    peek: 'Tap to peek',
    peekLabel: 'Peek at the secret place',
    place: 'Coffee Shop',
    placeIs: 'The place is the Coffee Shop.',
  },
}

export const ru: typeof en = {
  title: 'Две игры,',
  mark: 'один врун.',
  sketch: {
    line: 'Это рисовали четверо. Один из них не знал, что рисует.',
    ask: 'Кто из них шпион?',
    word: 'Улитка',
    right: 'Попался!',
    wrong: (agent) => `${agent} ни при чём.`,
    truth: (spy) => `Это была улитка. А ${spy} приделал ей колёса.`,
    spy: 'Шпион',
    again: 'Ещё раз',
    alt: (a) =>
      `Рисунок четырёх игроков. ${a.coral}: большая спираль. ${a.teal}: длинное низкое тело с поднятой головой. ${a.lilac}: два колеса и облачко дыма. ${a.blue}: глаза на стебельках и улыбка.`,
  },
  talk: {
    line: 'Место знают все, кроме одного. Слушайте, кто блефует.',
    question: 'Сколько там обычно сидят?',
    answer: 'Некоторые?\nВесь день.',
    doubt: 'Это про любое место.',
    peek: 'Подсмотреть',
    peekLabel: 'Подсмотреть секретное место',
    place: 'Кофейня',
    placeIs: 'Это место — кофейня.',
  },
}

export const strings: Partial<Record<LangCode, typeof en>> & { en: typeof en } = { en, ru }
