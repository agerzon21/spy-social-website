import type { LangCode } from '../../../i18n/languages'
import type { PlaceId } from './dealtIn.round'

/** A place's words. `local` and `spy` answer the three `questions`, in their order: `spy` is the bluff of someone who has no idea where they are. */
interface Place {
  name: string
  about: string
  local: [string, string, string]
  spy: [string, string, string]
}

/** DealtIn's words (agent names are the site's home.who.agents). Keep every answer under ~50 characters: two lines on a phone. */
export const en = {
  title: 'Tap your card',
  /** The full stop after a title, in the accent colour. */
  mark: '.',
  lede: 'Everyone gets the same secret. Except the spy.',
  /** The whole game in three lines, always on the page. */
  beats: ['Get a card.', 'Ask questions. Or draw, in Spy\u00A0Sketch.', 'Vote out the spy before they name the secret.'],

  card: {
    tap: 'Tap to reveal',
    spyTitle: "You're the Spy",
    spyLine: 'Work out where everyone is before they work out who you are.',
    localPill: "You're a Local",
    localFoot: '1 spy is among you',
    /** Over the place on the card that turns up at the end of a spy's round. */
    secretPill: 'The secret',
  },

  /** You're a Local: pick the agent who bluffs. `{place}` is replaced by the place's name, in bold. */
  local: { title: 'Who is the spy?', task: 'Your card says {place}. One of them has no idea.', hint: 'Tap the one who’s bluffing.', accuse: 'Spy?', spy: 'Spy' },
  /** You're the spy: pick the place. */
  spy: { title: 'Where are they?', task: 'They all know the place. Only you don’t.' },

  questions: ['What did you bring?', 'What can you hear?', 'How do you leave?'],
  places: {
    submarine: {
      name: 'Submarine',
      about: 'A quiet boat that travels deep under the sea.',
      local: ['Not much. You share a bunk, so you pack light.', 'A steady hum. And a ping now and then.', 'Through the hatch, but only once we are up.'],
      spy: ['Sunglasses. It gets bright out there.', 'Wind, mostly. And seagulls.', 'Same door I came in. It is always open.'],
    },
    lighthouse: {
      name: 'Lighthouse',
      about: 'A tall tower with a lamp that guides ships at night.',
      local: ['A thick coat and a lot of books. Visitors are rare.', 'Waves. All night, every night.', 'Down a lot of stairs, then I wait for the boat.'],
      spy: ['My ticket. They check it at the door.', 'People laughing at the next table.', 'I just follow the crowd out.'],
    },
    theater: {
      name: 'Theater',
      about: 'A stage, a red curtain and rows of seats in the dark.',
      local: ['Nothing that rings. People get very upset.', 'Someone unwrapping a candy very, very slowly.', 'When the lights come up, with everyone else.'],
      spy: ['Boots, and a spare pair of socks.', 'An engine. You stop noticing it after a while.', 'By boat, if the weather allows.'],
    },
    skiLodge: {
      name: 'Ski Lodge',
      about: 'A warm cabin by the slopes, with a fire going.',
      local: ['Two pairs of gloves. One is always wet.', 'The fire crackling, and heavy boots coming in.', 'The quick way down, if my legs still work.'],
      spy: ['My best suit. People dress up here.', 'Nothing. Talking is against the rules.', 'Up the ladder, one at a time.'],
    },
    bakery: {
      name: 'Bakery',
      about: 'Ovens on before sunrise and bread in the window.',
      local: ['Nothing. I always leave with more than I came with.', 'A timer going off, and then everybody moves.', 'With a warm paper bag.'],
      spy: ['A flashlight. You can hardly see in here.', 'Applause, if it goes well.', 'Slowly. The path is icy.'],
    },
  } as Record<PlaceId, Place>,

  /** The end of a round: the stamp, the truth as a title (no full stop: `mark` adds it), and one line under it. */
  verdict: {
    localWin: { stamp: 'Spy caught', line: 'The other two knew the place all along.' },
    /** `agent`: the one the visitor accused, who was honest. */
    localLose: { stamp: 'Spy got away', line: (agent: string) => `${agent} was telling the truth.` },
    spyWin: { stamp: 'Spy wins', line: 'Name the secret and the round is yours.' },
    spyLose: { stamp: 'Cover blown', line: 'One wrong guess and everyone knows it’s you.' },
    itWasAgent: (agent: string) => `It was ${agent}`,
    itWasPlace: (place: string) => `It was the ${place}`,
  },
  again: 'Deal again',

  /** For screen readers. */
  aria: {
    cardDown: 'Your card, face down. Reveal',
    cardUp: (what: string) => `Your card: ${what}`,
    youAreSpy: 'You’re the Spy. You don’t know the place.',
    youAreLocal: (place: string) => `You’re a Local. The place is ${place}.`,
  },
}

/** Russian: polite «вы» as on the site, nothing that needs a place's name in another case, no past tense about the visitor's gender. */
export const ru: typeof en = {
  title: 'Откройте карту',
  mark: '.',
  lede: 'Секрет один на всех. Не\u00A0знает его только шпион.',
  beats: ['Получите карту.', 'Спрашивайте. Или рисуйте в Spy\u00A0Sketch.', 'Найдите шпиона, пока он не назвал секрет.'],

  card: {
    tap: 'Посмотреть',
    spyTitle: 'Вы шпион',
    spyLine: 'Поймите, где все, пока они не поняли, кто вы.',
    localPill: 'Вы из местных',
    localFoot: 'Среди вас 1 шпион',
    secretPill: 'Секрет',
  },

  local: { title: 'Кто шпион?', task: 'На вашей карте: {place}. Но один из них этого не знает.', hint: 'Нажмите на того, кто блефует.', accuse: 'Шпион?', spy: 'Шпион' },
  spy: { title: 'Где они?', task: 'Место знают все. Кроме вас.' },

  questions: ['Что у вас с собой?', 'Что здесь слышно?', 'Как отсюда уйти?'],
  places: {
    submarine: {
      name: 'Подводная лодка',
      about: 'Бесшумно идёт глубоко под водой.',
      local: ['Почти ничего. Койка одна на двоих, места мало.', 'Ровный гул. И иногда короткий «пинг».', 'Через люк. Но только когда поднимемся.'],
      spy: ['Солнечные очки. Там очень ярко.', 'В основном ветер. И чайки.', 'Через ту же дверь. Она всегда открыта.'],
    },
    lighthouse: {
      name: 'Маяк',
      about: 'Высокая башня, чей свет ночью ведёт корабли.',
      local: ['Тёплая куртка и стопка книг. Гости тут редкость.', 'Волны. Всю ночь, каждую ночь.', 'Вниз по длинной лестнице, а потом ждать катер.'],
      spy: ['Билет. Его проверяют на входе.', 'Как смеются за соседним столиком.', 'Да просто за толпой.'],
    },
    theater: {
      name: 'Театр',
      about: 'Сцена, красный занавес и ряды кресел в темноте.',
      local: ['Телефон, но без звука. Иначе так посмотрят!', 'Кто-то очень, очень медленно разворачивает конфету.', 'Вместе со всеми, когда зажжётся свет.'],
      spy: ['Сапоги и запасные носки.', 'Мотор. Потом его перестаёшь замечать.', 'На лодке, если погода позволит.'],
    },
    skiLodge: {
      name: 'Лыжная база',
      about: 'Тёплый дом у склона, и в камине горит огонь.',
      local: ['Две пары перчаток. Одна всегда мокрая.', 'Треск дров и топот тяжёлых ботинок.', 'Вниз, и побыстрее. Если ноги ещё держат.'],
      spy: ['Лучший костюм. Тут принято наряжаться.', 'Ничего. Разговаривать здесь запрещено.', 'Вверх по лестнице, строго по одному.'],
    },
    bakery: {
      name: 'Пекарня',
      about: 'Печи горят ещё до рассвета, а в витрине хлеб.',
      local: ['Ничего. Зато отсюда всегда с полными руками.', 'Звенит таймер, и все сразу бегут.', 'С тёплым бумажным пакетом.'],
      spy: ['Фонарик. Тут почти ничего не видно.', 'Аплодисменты, если всё удалось.', 'Медленно. Тропинка вся во льду.'],
    },
  },

  verdict: {
    localWin: { stamp: 'Шпион пойман', line: 'Остальные двое и правда знали место.' },
    localLose: { stamp: 'Шпион ушёл', line: (agent) => `${agent} говорил правду.` },
    spyWin: { stamp: 'Шпион победил', line: 'Секрет назван, раунд ваш.' },
    spyLose: { stamp: 'Провал', line: 'Одна ошибка, и все поняли, кто шпион.' },
    itWasAgent: (agent) => `Это ${agent}`,
    itWasPlace: (place) => `Это ${place}`,
  },
  again: 'Сдать ещё раз',

  aria: {
    cardDown: 'Ваша карта лежит рубашкой вверх. Открыть',
    cardUp: (what) => `Ваша карта: ${what}`,
    youAreSpy: 'Вы шпион. Вы не знаете, что это за место.',
    youAreLocal: (place) => `Вы из местных. Место: ${place}.`,
  },
}

export const strings: Partial<Record<LangCode, typeof en>> & { en: typeof en } = { en, ru }
