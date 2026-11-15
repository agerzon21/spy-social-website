#!/usr/bin/env node
// Puts what render.sh drew where the site serves it (uq-autorender-1115), then records it in the manifest
// (live/index.json) the site and middleware.ts read. Only the planned copies' own files (u-<item>-<serial>...) go up;
// the plain Legendaries' renders the item steps also make stay behind.
//   node upload.mjs <work dir> <out dir> --dest fn:<archive-art function url>   (ARCHIVE_ART_SECRET in the env)
//   node upload.mjs <work dir> <out dir> --dest dir:<folder>                    (a local stand-in for the bucket)
// Storage layout (bucket archive-art): live/art|scene|item|worn|motion/<file>, live/og/a/<key>.jpg, live/index.json:
//   {v: 1, updated, copies: {key: {f: float, art, scene, item, worn: 1, motion: [langs or "*"], og: hash, n: tries, t}}}
// A copy's entry is written only after all its files are up; a failed upload leaves the copy for the next run.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const args = process.argv.slice(2);
const [WORK, OUT] = args;
const destArg = args[args.indexOf('--dest') + 1] ?? '';
if (!WORK || !OUT || !/^(fn|dir):.+/.test(destArg)) {
  console.error('usage: upload.mjs <work dir> <out dir> --dest fn:<url> | dir:<folder>');
  process.exit(2);
}
const plan = JSON.parse(readFileSync(join(WORK, 'plan.json'), 'utf8'));
const keys = new Set(plan.keys);
const TYPES = { webp: 'image/webp', jpg: 'image/jpeg', json: 'application/json' };

const [mode, target] = [destArg.slice(0, destArg.indexOf(':')), destArg.slice(destArg.indexOf(':') + 1)];
const secret = process.env.ARCHIVE_ART_SECRET ?? '';
if (mode === 'fn' && !secret) {
  console.error('upload: ARCHIVE_ART_SECRET is not set');
  process.exit(2);
}

async function put(path, body) {
  if (mode === 'dir') {
    const f = join(target, path);
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, body);
    return;
  }
  const ext = path.split('.').pop();
  for (let i = 1; ; i++) {
    const r = await fetch(`${target}?path=${encodeURIComponent(path)}`, {
      method: 'PUT',
      headers: { 'x-archive-art-secret': secret, 'content-type': TYPES[ext] ?? 'application/octet-stream' },
      body,
    });
    if (r.ok) return;
    const t = (await r.text()).slice(0, 200);
    if (i >= 3 || (r.status >= 400 && r.status < 500 && r.status !== 429)) throw new Error(`upload ${path}: HTTP ${r.status} ${t}`);
    await new Promise((ok) => setTimeout(ok, 2000 * i));
  }
}

/** The manifest patch: merged server-side (fn) or here (dir). */
async function commit(entries) {
  if (mode === 'dir') {
    const f = join(target, 'live/index.json');
    const m = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : { v: 1, copies: {} };
    for (const [k, e] of Object.entries(entries)) m.copies[k] = { ...e, n: (m.copies[k]?.f === e.f ? m.copies[k]?.n ?? 0 : 0) + 1 };
    m.updated = new Date().toISOString();
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, JSON.stringify(m));
    return;
  }
  const r = await fetch(`${target}?op=manifest`, {
    method: 'POST',
    headers: { 'x-archive-art-secret': secret, 'content-type': 'application/json' },
    body: JSON.stringify({ copies: entries }),
  });
  if (!r.ok) throw new Error(`manifest: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`);
}

/** The key a file belongs to (u-<item>-<serial>), or null. */
function keyOf(dir, file) {
  const base = file.replace(/\.(webp|jpg)$/, '');
  if (dir === 'motion') return base.replace(/\.poster$/, '').replace(/\.(en|es|ru|zh-Hans|hi|ar|fr|bn|pt-BR|id)$/, '');
  if (dir === 'worn') return base.replace(/-(m|f)$/, '');
  if (dir === 'art' || dir === 'scene') return base.replace(/-s$/, '');
  return base;
}

const files = {}; // key -> [[storage path, local file]]
const add = (key, sp, lf) => (files[key] ??= []).push([sp, lf]);
for (const dir of ['art', 'scene', 'item', 'worn', 'motion']) {
  const d = join(OUT, 'archive', dir);
  if (!existsSync(d)) continue;
  for (const f of readdirSync(d)) {
    if (!/\.webp$/.test(f)) continue;
    const k = keyOf(dir, f);
    if (keys.has(k)) add(k, `live/${dir}/${f}`, join(d, f));
  }
}
const ogIndex = existsSync(join(OUT, 'og/index.json')) ? JSON.parse(readFileSync(join(OUT, 'og/index.json'), 'utf8')).a ?? {} : {};
for (const k of Object.keys(ogIndex)) if (keys.has(k) && existsSync(join(OUT, 'og/a', `${k}.jpg`))) add(k, `live/og/a/${k}.jpg`, join(OUT, 'og/a', `${k}.jpg`));
const motionIndex = existsSync(join(OUT, 'archive/motion/index.json')) ? JSON.parse(readFileSync(join(OUT, 'archive/motion/index.json'), 'utf8')) : {};

const entries = {};
let up = 0;
const failed = [];
for (const key of plan.keys) {
  const list = files[key] ?? [];
  const at = (p) => list.some(([sp]) => sp === p);
  const e = { f: plan.floats[key], t: new Date().toISOString() };
  if (at(`live/art/${key}.webp`) && at(`live/art/${key}-s.webp`)) e.art = 1;
  if (at(`live/scene/${key}.webp`) && at(`live/scene/${key}-s.webp`)) e.scene = 1;
  if (at(`live/item/${key}.webp`)) e.item = 1;
  if (at(`live/worn/${key}-m.webp`) && at(`live/worn/${key}-f.webp`)) e.worn = 1;
  const langs = motionIndex[key];
  if (Array.isArray(langs) && langs.length && langs.every((l) => (l === '*' ? at(`live/motion/${key}.webp`) : at(`live/motion/${key}.${l}.webp`)))) e.motion = langs;
  if (ogIndex[key] && at(`live/og/a/${key}.jpg`)) e.og = ogIndex[key];
  const want = plan.steps[key] ?? [];
  const missing = want.filter((s) => (s === 'motion' ? !e.motion : s === 'og' ? !e.og : !e[s]));
  try {
    for (const [sp, lf] of list) {
      await put(sp, readFileSync(lf));
      up++;
    }
    entries[key] = e;
    console.log(`${key}: ${list.length} files${missing.length ? `, MISSING ${missing.join(' ')}` : ''}`);
    if (missing.length) failed.push(`${key} (${missing.join(' ')})`);
  } catch (err) {
    console.error(`${key}: ${err.message}`);
    failed.push(`${key} (upload)`);
  }
}
if (Object.keys(entries).length) await commit(entries);
console.log(`upload: ${up} files, ${Object.keys(entries).length} of ${plan.keys.length} copies in the manifest${failed.length ? `; incomplete: ${failed.join(', ')}` : ''}`);
if (failed.length) process.exitCode = 3;
