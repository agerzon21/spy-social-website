#!/usr/bin/env node
// The archive-art job's plan (uq-autorender-1115): which minted Uniques still have no picture, and the cells each
// drawing step takes. A copy is done when the committed pictures have it (public/archive/art/index.json: the hand runs
// of scripts/archive-art and archive-item-art drew every step together) or when the job's manifest in Storage
// (live/index.json) has it WITH THE SAME FLOAT and every step its item needs (a serial reused after the launch reset, or
// a step that failed, is drawn again, up to 3 tries).
//
//   node scripts/archive-autorender/plan.mjs <work dir> [--uniques file | --ledger url] [--manifest file | url]
//        [--max 40] [--only u-<item>-<serial>,...] [--force]
//
// Writes <work>/new.json ({copies: [...]}: the ledger's own rows, for bust.mjs / layers.mjs), cells-tile.json,
// cells-scene.json, cells-motion.json (every moving one, English), cells-worded.json (those with words: all ten
// languages), plan.json ({chain, keys, steps: {key: [steps]}, floats}) and prints the count. --force draws --only's
// keys even if done (a redraw after an app update).
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : dflt;
};
const WORK = args[0];
if (!WORK || WORK.startsWith('--')) {
  console.error('usage: plan.mjs <work dir> [--uniques file | --ledger url] [--manifest file|url] [--max N] [--only keys] [--force]');
  process.exit(2);
}
const LEDGER = opt('ledger', process.env.LEDGER_URL || 'https://ajobkfasquywiawjfdxg.supabase.co/functions/v1/ledger');
const MANIFEST = opt('manifest', process.env.ARCHIVE_ART_MANIFEST || 'https://ajobkfasquywiawjfdxg.supabase.co/storage/v1/object/public/archive-art/live/index.json');
const MAX = Number(opt('max', process.env.ARCHIVE_ART_MAX || '40'));
const ONLY = opt('only', '') ? new Set(opt('only', '').split(',').filter(Boolean)) : null;
const FORCE = args.includes('--force');

// The rules the hand runs follow (commits 28eed81, 7f52e0d, 533964e; scripts/archive-art/motion.py WORDED):
/** Scenes whose pictures carry the app's words: one loop per language. */
export const WORDED = new Set(['celebration_paper_plane', 'local_laser_trap', 'local_unmasked']);
/** Celebrations shown from their loop's still alone (no scene of their own). */
export const NO_SCENE = new Set(['celebration_paper_plane', 'celebration_vanishing_act']);
export const LANGS = ['en', 'es', 'ru', 'zh-Hans', 'hi', 'ar', 'fr', 'bn', 'pt-BR', 'id'];
const WEARABLE = /^(hat|glasses|outfit|accessory|background)_/;
const MOVING = /^(celebration|local)_/;

/** The steps a copy of this item needs. */
export function stepsOf(code) {
  const s = ['art'];
  if ((MOVING.test(code) || code.startsWith('frame_')) && !NO_SCENE.has(code)) s.push('scene');
  if (MOVING.test(code)) s.push('motion');
  // A border alone: border.py lifts Black Diamond's off its scene (its thresholds are that border's).
  if (WEARABLE.test(code) || code === 'frame_black_diamond') s.push('item');
  if (WEARABLE.test(code)) s.push('worn');
  s.push('og');
  return s;
}

/** A step present in a manifest entry. */
const has = (e, step) => (step === 'motion' ? Array.isArray(e.motion) && e.motion.length > 0 : step === 'og' ? typeof e.og === 'string' : e[step] === 1);

async function readJson(src, fallback) {
  try {
    if (/^https?:/.test(src)) {
      const r = await fetch(src, { headers: { 'cache-control': 'no-cache' } });
      if (r.status === 404 || r.status === 400) return fallback; // Storage answers 400 for a missing object
      if (!r.ok) throw new Error(`${src}: HTTP ${r.status}`);
      return await r.json();
    }
    return existsSync(src) ? JSON.parse(readFileSync(src, 'utf8')) : fallback;
  } catch (e) {
    if (fallback === undefined) throw e;
    console.error(`plan: ${src} unreadable (${e.message}); treated as empty`);
    return fallback;
  }
}

const uniques = opt('uniques') ? JSON.parse(readFileSync(opt('uniques'), 'utf8')) : await readJson(`${LEDGER}?op=uniques`, undefined);
if (!uniques || !Array.isArray(uniques.copies)) throw new Error('plan: the ledger gave no copies list');
const manifest = await readJson(MANIFEST, { copies: {} });
const live = (manifest && manifest.copies) || {};
const committed = new Set(JSON.parse(readFileSync(join(SITE, 'public/archive/art/index.json'), 'utf8')));

const todo = [];
let done = 0;
for (const c of uniques.copies) {
  if (!c || typeof c.item_code !== 'string' || !/^[a-z0-9_]+$/.test(c.item_code) || !Number.isInteger(c.serial) || c.serial < 1) continue;
  if (typeof c.float !== 'string' || !/^0\.\d+$/.test(c.float)) continue;
  const key = `u-${c.item_code}-${c.serial}`;
  if (ONLY && !ONLY.has(key)) continue;
  const steps = stepsOf(c.item_code);
  const e = live[key];
  // Drawn: every step, or tried 3 times with this float (an item the site's data doesn't know yet has no card: not
  // drawn again each run; the next app/site update's hand run or a --force run does it).
  const ok = committed.has(key) || (e && e.f === c.float && (steps.every((s) => has(e, s)) || (e.n ?? 0) >= 3));
  if (ok && !FORCE) {
    done++;
    continue;
  }
  todo.push({ c, key, steps });
}
// The oldest first: a burst of mints is drawn in order, the rest on the next run.
todo.sort((a, b) => String(a.c.minted_at ?? '').localeCompare(String(b.c.minted_at ?? '')) || a.key.localeCompare(b.key));
const batch = todo.slice(0, MAX);

mkdirSync(WORK, { recursive: true });
const cell = ({ c, key }, extra = {}) => ({ key, kind: c.item_kind === 'title' ? 'title' : 'avatar', code: c.item_code, serial: c.serial, float: c.float, pattern: c.pattern, ...extra });
const empty = (code) => (code.startsWith('frame_') ? { empty: true } : {});
const tile = batch.map((t) => cell(t, empty(t.c.item_code)));
const scene = batch.filter((t) => t.steps.includes('scene')).map((t) => cell(t, { bare: true, ...empty(t.c.item_code) }));
const motion = batch.filter((t) => t.steps.includes('motion')).map((t) => cell(t, { bare: true }));
const worded = motion.filter((m) => WORDED.has(m.code));
const w = (f, v) => writeFileSync(join(WORK, f), JSON.stringify(v));
w('new.json', { copies: batch.map((t) => t.c) });
w('cells-tile.json', tile);
w('cells-scene.json', scene);
w('cells-motion.json', motion);
w('cells-worded.json', worded);
w('plan.json', {
  chain: uniques.chain ?? null,
  keys: batch.map((t) => t.key),
  steps: Object.fromEntries(batch.map((t) => [t.key, t.steps])),
  floats: Object.fromEntries(batch.map((t) => [t.key, t.c.float])),
  left: todo.length - batch.length,
});
console.log(`plan: ${uniques.copies.length} copies on the ${uniques.chain ?? '?'} chain, ${done} drawn, ${batch.length} to draw now${todo.length > batch.length ? `, ${todo.length - batch.length} on the next run` : ''}`);
for (const t of batch) console.log(`  ${t.key} ${t.steps.join(' ')}`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `count=${batch.length}\nleft=${todo.length - batch.length}\n`);
