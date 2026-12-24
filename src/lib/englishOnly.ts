/**
 * Pages whose words are English in every language (seo-canonical-1224): the legal pages that bind in English
 * (LegalPage `english`, LanguageNotice `english`) and the giveaways' rules. In another language only the site's menus
 * and the note at the top change, so search engines read ?lang=fr as a copy of the English page: Search Console
 * (Dec 23) listed such addresses as "Duplicate, Google chose different canonical than user". Each has one address:
 * its canonical is the bare (English) one in every language, it names no other language's address as an alternate
 * (SiteHead), the prerendered files keep that canonical (scripts/prerender.mjs) and the sitemap lists it once
 * (public/sitemap.xml, vite.config.ts). A page that gets translated leaves this list in the same change.
 *
 * No imports: vite.config.ts reads this file on its own (siteModule).
 */
export const ENGLISH_ONLY_PAGES: readonly string[] = [
  '/privacy',
  '/terms',
  '/child-safety',
  '/transparency',
  '/ledger',
  '/giveaway',
  '/instagram-giveaway',
  '/threads-giveaway',
  '/x-giveaway',
  '/discord-giveaway',
]

export const isEnglishOnly = (path: string): boolean => ENGLISH_ONLY_PAGES.includes(path)
