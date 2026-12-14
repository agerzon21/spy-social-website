#!/usr/bin/env node
/**
 * Counts the guides' words (src/guides/words.ts) and checks that none repeats and none is in a pack of the game:
 *   node scripts/guides/check-words.mjs <app repo>
 * The packs' words come from the app repo's files (supabase/content/i18n/source.json and the first Sketch seed).
 */
import { readFileSync } from 'node:fs'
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
}
process.exit(bad ? 1 : 0)
