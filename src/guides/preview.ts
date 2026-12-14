import { LIVE } from '../lib/legalRelease'
import { guideCard, guideLang, GUIDES, guidesOn, guideText } from './meta'

/** For scripts/prerender.mjs (src/prerender.tsx exports these): every guide's address, and whether its route is on. */
export const GUIDE_PAGES = GUIDES.map((g) => ({ slug: g.path.slice(1), on: guidesOn(LIVE.webPlayClosed).includes(g) }))

/** What a guide's file in `lang` says in its link preview: whether it's written in that language, its card and the card's alt text. */
export function guidePreview(path: string, lang: string): { own: boolean; card: string; alt: string } | null {
  const guide = GUIDES.find((g) => g.path === path)
  return guide ? { own: guideLang(guide, lang) === lang, card: guideCard(guide, lang), alt: `SpySocial: ${guideText(guide, lang).card}` } : null
}
