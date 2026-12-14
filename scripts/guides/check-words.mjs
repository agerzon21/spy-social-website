#!/usr/bin/env node
/**
 * Counts the guides' words (src/guides/words.ts) and checks that none repeats and none is in a pack of the game:
 *   node scripts/guides/check-words.mjs <app repo>
 * The packs' words come from the app repo's files (supabase/content/i18n/source.json and the first Sketch seed).
 *
 * The other languages (src/guides/locales, site-guides-l10n-1214): 200 words in three levels plus the winter list, and
 * the pairs. Their packs: source.json (Spanish), <lang>.json, and every name those languages have in the migrations.
 * Compared without case, accents and apostrophe style.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { transformSync } from 'esbuild'

const app = process.argv[2]
const here = new URL('../../src/guides/words.ts', import.meta.url)
const { code } = transformSync(readFileSync(here, 'utf8'), { loader: 'ts', format: 'esm' })
const { WORDS } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)
const packs = { en: new Set(), ru: new Set() }
if (app) {
  const src = JSON.parse(readFileSync(resolve(app, 'supabase/content/i18n/source.json'), 'utf8'))
  for (const item of Object.values(src.items)) for (const l of ['en', 'ru']) packs[l].add(String(item[l]).toLowerCase())
  const sql = readFileSync(resolve(app, 'supabase/migrations/20260929140000_seed_sketch_categories.sql'), 'utf8')
  for (const m of sql.matchAll(/'sk_[a-z]_\d+'\)?,? ?'(en|ru)', '((?:[^']|'')+)'/g)) packs[m[1]].add(m[2].toLowerCase())
}
let bad = 0
for (const lang of ['en', 'ru']) {
  const seen = new Set()
  for (const level of WORDS[lang]) {
    const words = level.groups.flatMap((g) => g.words)
    console.log(lang, level.id, words.length)
    for (const word of words) {
      const key = word.toLowerCase()
      if (seen.has(key)) { bad++; console.log('  twice:', word) }
      if (packs[lang].has(key)) { bad++; console.log('  in a pack:', word) }
      seen.add(key)
    }
  }
  console.log(lang, 'total', seen.size, '· pack words known:', packs[lang].size)
  if (seen.size !== { en: 224, ru: 84 }[lang]) { bad++; console.log('  not the number of words the pages say:', seen.size) }
}

const plain = (w) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase().trim()
// Every name a pack has in `lang` in the app repo's migrations, plain (accents and case off).
const migrated = (lang) => {
  const out = new Set()
  if (!app) return out
  const dir = resolve(app, 'supabase/migrations')
  const name = new RegExp(`'${lang}', *'((?:[^']|'')+)'`, 'g')
  for (const sql of readdirSync(dir).filter((f) => f.endsWith('.sql'))) for (const m of readFileSync(resolve(dir, sql), 'utf8').matchAll(name)) out.add(plain(m[1].replace(/''/g, "'")))
  return out
}
// English and Russian against the migrations too: source.json is older than the Sketchbook lists and the Oct 27 swaps.
// "Movie Night" is the name of a pack, not a word in one.
const PACK_NAMES = new Set(['movie night'])
for (const lang of ['en', 'ru']) {
  const pack = migrated(lang)
  const also = WORDS[lang].flatMap((l) => l.groups.flatMap((g) => g.words)).filter((w) => pack.has(plain(w)) && !PACK_NAMES.has(plain(w)))
  bad += also.length
  console.log(lang, 'in the migrations:', pack.size, 'names ·', also.length ? `in a pack: ${also.join(', ')}` : 'none of our words')
}

const locales = new URL('../../src/guides/locales/', import.meta.url)
for (const file of readdirSync(locales)) {
  const lang = file.replace(/\.ts$/, '')
  const js = transformSync(readFileSync(new URL(file, locales), 'utf8'), { loader: 'ts', format: 'esm' }).code
  const { default: g } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)
  const pack = new Set()
  if (app) {
    const i18n = resolve(app, 'supabase/content/i18n')
    const items = JSON.parse(readFileSync(resolve(i18n, lang === 'es' ? 'source.json' : `${lang}.json`), 'utf8')).items
    for (const item of Object.values(items)) pack.add(plain(String(typeof item === 'string' ? item : (item[lang] ?? item.name))))
    for (const w of migrated(lang)) pack.add(w)
  }
  const seen = new Set()
  let main = 0
  for (const level of g.levels) {
    const words = level.groups.flatMap((x) => x.words)
    if (level.id !== 'winter') main += words.length
    console.log(lang, level.id, words.length)
    for (const word of words) {
      const key = plain(word)
      if (seen.has(key)) { bad++; console.log('  twice:', word) }
      if (pack.has(key)) { bad++; console.log('  in a pack:', word) }
      seen.add(key)
    }
  }
  for (const word of g.pairs.flat()) if (pack.has(plain(word))) { bad++; console.log('  pair word in a pack:', word) }
  if (main !== 200) { bad++; console.log('  not 200 words:', main) }
  console.log(lang, 'total', seen.size, '· pairs', g.pairs.length, '· pack words known:', pack.size)
}
process.exit(bad ? 1 : 0)
