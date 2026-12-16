import type { LangCode } from '../../../i18n'

/** The items' names and rarities are in vault.items.ts (all ten languages); the Archive link uses header.siteMenu. */
export const en = {
  title: 'Dress',
  mark: 'the part.',
  line: 'Hats, glasses, outfits, victory scenes. You earn them by playing. We never sell them.',
  /** The agent is a button: each press puts on the next thing. */
  agent: 'Your agent. Press to try another look.',
  /** Said once after a press. */
  wearing: (item: string) => `Now wearing: ${item}`,
  list: 'Some of the items',
}

export const ru: typeof en = {
  title: 'Войдите',
  mark: 'в образ.',
  line: 'Шляпы, очки, костюмы, победные сцены. Всё это вы получаете за игру. Мы ничего из этого не продаём.',
  agent: 'Ваш агент. Нажмите, чтобы примерить другой образ.',
  wearing: (item) => `Сейчас на агенте: ${item}`,
  list: 'Некоторые предметы',
}

export const strings: Partial<Record<LangCode, typeof en>> & { en: typeof en } = { en, ru }
