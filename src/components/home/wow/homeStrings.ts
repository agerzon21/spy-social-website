import type { LangCode } from '../../../i18n'
import { pageTable } from '../../../i18n/pageTable'
import * as dealtIn from './dealtIn.strings'
import * as finale from './finale.strings'
import * as hero from './hero.strings'
import * as playWith from './playWith.strings'
import * as tongues from './tongues.strings'
import * as twoGames from './twoGames.strings'
import * as vault from './vault.strings'
import * as watchIt from './watchIt.strings'

/**
 * The home page's words, all its sections in one table. English and Russian are each section's own *.strings.ts, in the
 * page's code; the other eight languages are ./locales/<code>.ts, a chunk each, loaded before the page paints in it
 * (i18n/pageTable). A component reads its part: `homeTable(lang).hero`.
 */
const en = {
  hero: hero.en,
  dealtIn: dealtIn.en,
  twoGames: twoGames.en,
  watchIt: watchIt.en,
  playWith: playWith.en,
  vault: vault.en,
  tongues: tongues.en,
  finale: finale.en,
}
export type HomeStrings = typeof en

const ru: HomeStrings = {
  hero: hero.ru,
  dealtIn: dealtIn.ru,
  twoGames: twoGames.ru,
  watchIt: watchIt.ru,
  playWith: playWith.ru,
  vault: vault.ru,
  tongues: tongues.ru,
  finale: finale.ru,
}

export const homeTable: (lang: LangCode) => HomeStrings = pageTable<HomeStrings>({ en, ru }, import.meta.glob<{ default: HomeStrings }>('./locales/*.ts'))
