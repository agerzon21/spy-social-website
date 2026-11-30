#!/usr/bin/env node
// One Metro for every harness step of a run (uq-autorender-1115): the app's qa/overflow work tree with the archive_art
// scene registered, as qa/overflow/archiveArt.mjs does when it starts its own; archiveArt.mjs and archiveMotion.mjs
// then find it serving and leave it be. `stop` ends only the process group this started (its pid in <pidfile>).
//   node metro.mjs start <app checkout> <port> <pidfile>      (OVERFLOW_WORK: where the work tree goes)
//   node metro.mjs stop <pidfile>
import { readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'stop') {
  const [pidfile] = rest;
  if (pidfile && existsSync(pidfile)) {
    const pid = Number(readFileSync(pidfile, 'utf8').trim());
    if (Number.isInteger(pid) && pid > 1) {
      try {
        process.kill(-pid, 'SIGTERM');
        console.log('metro: stopped process group', pid);
      } catch {
        console.log('metro: process group', pid, 'already gone');
      }
    }
    rmSync(pidfile, { force: true });
  }
  process.exit(0);
}
if (cmd !== 'start' || rest.length < 3) {
  console.error('usage: metro.mjs start <app checkout> <port> <pidfile> | stop <pidfile>');
  process.exit(2);
}
const [app, portS, pidfile] = rest;
const port = Number(portS);
const tree = await import(pathToFileURL(join(resolve(app), 'qa/overflow/lib/tree.mjs')).href);
if (await tree.serving(port)) {
  console.error(`metro: something already serves ${port}; refusing to share it (pick another port)`);
  process.exit(1);
}
tree.syncTree();
const idx = join(tree.TREE, 'ovf/scenes/index.ts');
let s = readFileSync(idx, 'utf8');
if (!s.includes("id: 'archive_art'")) {
  s = s.replace('export const SCENES: SceneEntry[] = [', "export const SCENES: SceneEntry[] = [\n  { id: 'archive_art', group: 'Archive', title: 'The website Archive pictures', langs: ['en'], load: () => require('./archiveArt').scenes },");
  writeFileSync(idx, s);
}
const m = await tree.startMetro(port);
writeFileSync(pidfile, String(m.child.pid));
console.log('metro: pid', m.child.pid, 'log', m.log);
try {
  const w = await tree.warmBundle(port);
  console.log('metro: bundle', w.bytes, 'bytes in', w.ms, 'ms');
} catch (e) {
  tree.stopMetro(m);
  rmSync(pidfile, { force: true });
  throw e;
}
m.child.unref();
process.exit(0);
