#!/usr/bin/env node
/**
 * LIVE-VERSIONS-1202: updates src/lib/liveVersions.json, the "Live versions" box at the top of /whats-new
 * (one card per platform: store version, "Updated <day>", 3-5 lines of what's new in 10 languages).
 * Run it on EVERY release a player can see: a store version going live (App Store / Google Play), a phone update
 * that changes what players see, a play.spysocial.app deploy. Then build, commit as Alex and push site main.
 *
 *   node scripts/set-live-versions.mjs --platform ios,android [--version 2.2.1] [--or-newer yes|no] [--date 2026-12-03] [--notes notes.json]
 *   node scripts/set-live-versions.mjs --platform web [--date 2026-12-03] [--notes notes.json]
 *   node scripts/set-live-versions.mjs --platform steam --version 1.0.0 --notes notes.json   (Steam: shows "Coming later" while it has no version)
 *   node scripts/set-live-versions.mjs --check        (validate the file only)
 *
 * --version  the store version (x.y.z); left out = unchanged; "none" clears it (web never has one). Setting it clears or-newer.
 * --or-newer yes: the card says "v<version> or newer" and shows no day (SITE-WHATSNEW-FIX-1206: a store may already have
 *            a newer build, e.g. Play on 2.2.3 while Apple holds 2.2.3 for a manual release). no: back to the exact version.
 * --date     the day it went live, YYYY-MM-DD; left out = today in New York.
 * --notes    a JSON file {"en": [...], "es": [...], ... all 10 languages}, 3-5 short lines each, players' words:
 *            no commit ids, no "OTA", no claude.ai links, never "Dec 8". Left out = the platform keeps its lines.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const FILE = resolve(dirname(fileURLToPath(import.meta.url)), '../src/lib/liveVersions.json')
const LANGS = ['en', 'es', 'ru', 'zh-Hans', 'hi', 'ar', 'fr', 'bn', 'pt-BR', 'id']
const PLATFORMS = ['ios', 'android', 'web', 'steam']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const BANNED = [/\bOTA\b/i, /\b[0-9a-f]{7,40}\b/, /claude\.ai/i, /\bDec(ember)?\.?\s*8\b/i, /\b8\s*(дек|déc|dic|dez|des)/i]

const fail = (msg) => { console.error(`set-live-versions: ${msg}`); process.exit(1) }

function args(argv) {
  const out = {}
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (!a.startsWith('--')) fail(`unexpected argument ${a}`)
    const key = a.slice(2)
    if (key === 'check') { out.check = true; continue }
    if (i + 1 >= argv.length) fail(`${a} needs a value`)
    out[key] = argv[++i]
  }
  return out
}

function checkNotes(notes, where) {
  if (!notes || typeof notes !== 'object') fail(`${where}: notes missing`)
  for (const lang of LANGS) {
    const lines = notes[lang]
    if (!Array.isArray(lines) || lines.length < 3 || lines.length > 5) fail(`${where}: ${lang} needs 3-5 lines`)
    for (const line of lines) {
      if (typeof line !== 'string' || !line.trim()) fail(`${where}: ${lang} has an empty line`)
      for (const re of BANNED) if (re.test(line)) fail(`${where}: ${lang} line breaks the player-words rule (${re}): ${line}`)
    }
  }
  const extra = Object.keys(notes).filter((k) => !LANGS.includes(k))
  if (extra.length) fail(`${where}: unknown languages ${extra.join(', ')}`)
}

function checkFile(data) {
  for (const p of PLATFORMS) {
    const row = data.platforms?.[p]
    if (!row) fail(`platform ${p} missing`)
    if (row.version != null && !/^\d+\.\d+\.\d+$/.test(row.version)) fail(`${p}: version ${row.version} is not x.y.z`)
    if (row.orNewer !== undefined && (row.orNewer !== true || row.version == null)) fail(`${p}: orNewer must be true and needs a version (or be left out)`)
    if (row.updated != null && !/^[A-Z][a-z]+ \d{1,2}, \d{4}$/.test(row.updated)) fail(`${p}: updated ${row.updated} is not "December 2, 2026"`)
    if (p === 'steam' && row.version == null) continue // "Coming later"
    if (row.updated == null) fail(`${p}: updated missing`)
    checkNotes(row.notes, p)
  }
}

function dayText(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m || +m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > 31) fail(`--date ${iso} is not YYYY-MM-DD`)
  return `${MONTHS[+m[2] - 1]} ${+m[3]}, ${m[1]}`
}

const opts = args(process.argv.slice(2))
const data = JSON.parse(readFileSync(FILE, 'utf8'))
if (opts.check) { checkFile(data); console.log('liveVersions.json OK'); process.exit(0) }
if (!opts.platform) fail('--platform ios,android|web|steam is required')
const targets = opts.platform.split(',').map((s) => s.trim()).filter(Boolean)
for (const t of targets) if (!PLATFORMS.includes(t)) fail(`unknown platform ${t}`)
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date())
const updated = dayText(opts.date ?? today)
let notes
if (opts.notes) { notes = JSON.parse(readFileSync(resolve(opts.notes), 'utf8')); checkNotes(notes, opts.notes) }
for (const t of targets) {
  const row = data.platforms[t]
  if (opts.version !== undefined) {
    if (opts.version !== 'none' && !/^\d+\.\d+\.\d+$/.test(opts.version)) fail(`--version ${opts.version} is not x.y.z`)
    row.version = opts.version === 'none' ? null : opts.version
    delete row.orNewer
  }
  if (opts['or-newer'] !== undefined) {
    if (!['yes', 'no'].includes(opts['or-newer'])) fail('--or-newer takes yes or no')
    if (opts['or-newer'] === 'yes') row.orNewer = true
    else delete row.orNewer
  }
  row.updated = updated
  if (notes) row.notes = notes
}
checkFile(data)
writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n')
for (const t of targets) console.log(`${t}: ${data.platforms[t].version ?? '-'}${data.platforms[t].orNewer ? ' or newer' : ''} · Updated ${data.platforms[t].updated}`)
