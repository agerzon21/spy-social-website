#!/usr/bin/env python3
"""The launch reset's website step (uq-autorender-1115; LAUNCH-CHECKLIST-DEC7-8 Sun Dec 6 website build, pushed with
commit A at 10:03 Dec 8, before G at 10:39): the beta chain is wiped at WM and serials restart at #1, so every
committed picture of a beta copy (u-<item>-<serial>) would stand in for the launch copy with the same item and serial
(a committed file always wins over the archive-art job's). This removes them and their index entries:
  public/archive/{art,scene,item,worn,motion}/u-*  and  public/og/a/u-*
Kept: the plain Legendaries (l-*), the float page's examples (x-*), data/, the Market's pictures and cards (og/m).
  python3 scripts/archive-autorender/drop-beta.py [--dry-run] [public dir]
Prints what it removes. Commit by path with the site (git add -A public/archive public/og)."""
import json
import os
import sys

dry = '--dry-run' in sys.argv
args = [a for a in sys.argv[1:] if a != '--dry-run']
PUB = os.path.abspath(args[0] if args else os.path.join(os.path.dirname(__file__), '..', '..', 'public'))
beta = lambda k: k.startswith('u-')
gone = 0
for d in ('archive/art', 'archive/scene', 'archive/item', 'archive/worn', 'archive/motion', 'og/a'):
    p = os.path.join(PUB, d)
    if not os.path.isdir(p):
        continue
    files = [f for f in os.listdir(p) if beta(f)]
    gone += len(files)
    print(f'{d}: {len(files)} files')
    if not dry:
        for f in files:
            os.remove(os.path.join(p, f))
for d in ('archive/art', 'archive/scene', 'archive/item', 'archive/worn'):
    p = os.path.join(PUB, d, 'index.json')
    if os.path.exists(p):
        keys = json.load(open(p))
        kept = [k for k in keys if not beta(k)]
        print(f'{d}/index.json: {len(keys)} -> {len(kept)}')
        if not dry:
            with open(p, 'w') as fh:
                json.dump(kept, fh)
                fh.write('\n')
p = os.path.join(PUB, 'archive/motion/index.json')
if os.path.exists(p):
    m = json.load(open(p))
    kept = {k: v for k, v in m.items() if not beta(k)}
    print(f'archive/motion/index.json: {len(m)} -> {len(kept)}')
    if not dry:
        with open(p, 'w') as fh:
            json.dump(kept, fh, sort_keys=True)
            fh.write('\n')
p = os.path.join(PUB, 'og/index.json')
if os.path.exists(p):
    og = json.load(open(p))
    a = {k: v for k, v in og.get('a', {}).items() if not beta(k)}
    print(f"og/index.json a: {len(og.get('a', {}))} -> {len(a)} (m unchanged: {len(og.get('m', {}))})")
    if not dry:
        with open(p, 'w') as fh:
            json.dump({'a': dict(sorted(a.items())), 'm': dict(sorted(og.get('m', {}).items()))}, fh, separators=(',', ':'))
            fh.write('\n')
print(f"{'would remove' if dry else 'removed'} {gone} files")
