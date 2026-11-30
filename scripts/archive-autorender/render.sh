#!/usr/bin/env bash
# Draws the copies plan.mjs picked (uq-autorender-1115), every step the hand runs do, with their own scripts:
#   scripts/archive-autorender/render.sh <app checkout> <work dir with plan.mjs's files> <out dir>
# The app checkout: the app as shipped, node_modules installed, scripts/archive-art/standard-agents-1111.patch applied
# (the standard agents, no plate, the loop reader, qa/overflow/archiveMotion.mjs). Writes, as public/ has them:
#   <out>/archive/art/<key>.webp + -s.webp      the Unique tile (archive-art run.sh / webp.py)
#   <out>/archive/scene/<key>.webp + -s.webp    full frame, no foil (Heist, Getaway, Laser Trap, Unmasked, borders)
#   <out>/archive/motion/<key>[.<lang>].webp + .poster.webp, index.json   the loops (motion.py; 10 languages if worded)
#   <out>/archive/item/<key>.webp, <out>/archive/worn/<key>-m|f.webp       archive-item-art (bust, layers, mask, finish)
#   <out>/og/a/<key>.jpg, <out>/og/index.json   the link-preview cards (og-cards/make.py --keys)
# Env: METRO_PORT (8447), PLAYWRIGHT_PATH / PLAYWRIGHT_PKG (Playwright; CI: the job's), ARCHIVE_CHROME (a headless
# shell; CI: Playwright's own), OVERFLOW_WORK (the harness work tree; default <work>/ovf).
set -euo pipefail
APP="$(cd "$1" && pwd)"
WORK="$(cd "$2" && pwd)"
mkdir -p "$3"
OUT="$(cd "$3" && pwd)"
SITE="$(cd "$(dirname "$0")/../.." && pwd)"
PORT="${METRO_PORT:-8447}"
export OVERFLOW_WORK="${OVERFLOW_WORK:-$WORK/ovf}"
DT=80
LANGS_OTHER="es,ru,zh-Hans,hi,ar,fr,bn,pt-BR,id"
n() { python3 -c "import json,sys; print(len(json.load(open(sys.argv[1]))))" "$WORK/$1"; }
say() { echo "== $(date -u +%H:%M:%S) $*"; }

[ "$(n cells-tile.json)" -gt 0 ] || { say "nothing to draw"; exit 0; }
grep -q "__archiveNoPlate" "$APP/components/celebrations/CelebrationPreview.tsx" && [ -f "$APP/qa/overflow/archiveMotion.mjs" ] \
  || { echo "render: $APP lacks scripts/archive-art/standard-agents-1111.patch (git apply it first)" >&2; exit 2; }
mkdir -p "$OUT/archive/art" "$OUT/archive/scene" "$OUT/archive/motion" "$OUT/archive/item" "$OUT/archive/worn" "$OUT/og"

# 1. The harness steps share one Metro (stopped on any exit: only the process group metro.mjs started).
PIDFILE="$WORK/metro.pid"
trap 'node "$SITE/scripts/archive-autorender/metro.mjs" stop "$PIDFILE"' EXIT
say "metro on $PORT"
node "$SITE/scripts/archive-autorender/metro.mjs" start "$APP" "$PORT" "$PIDFILE"

say "tiles ($(n cells-tile.json))"
(cd "$APP" && node qa/overflow/archiveArt.mjs "$WORK/cells-tile.json" "$WORK/png-tile" --port "$PORT")
python3 "$SITE/scripts/archive-art/webp.py" "$WORK/png-tile" "$OUT/archive/art"

if [ "$(n cells-scene.json)" -gt 0 ]; then
  say "scenes ($(n cells-scene.json))"
  (cd "$APP" && node qa/overflow/archiveArt.mjs "$WORK/cells-scene.json" "$WORK/png-scene" --port "$PORT")
  python3 "$SITE/scripts/archive-art/webp.py" "$WORK/png-scene" "$OUT/archive/scene"
fi

if [ "$(n cells-motion.json)" -gt 0 ]; then
  say "loops ($(n cells-motion.json), $(n cells-worded.json) in 10 languages)"
  (cd "$APP" && node qa/overflow/archiveMotion.mjs "$WORK/cells-motion.json" "$WORK/frames" --lang en --port "$PORT" --dt $DT --to 4000)
  if [ "$(n cells-worded.json)" -gt 0 ]; then
    (cd "$APP" && node qa/overflow/archiveMotion.mjs "$WORK/cells-worded.json" "$WORK/frames" --lang "$LANGS_OTHER" --port "$PORT" --dt $DT --to 4000)
  fi
  python3 "$SITE/scripts/archive-art/motion.py" "$WORK/frames" "$WORK/cells-motion.json" "$OUT/archive/motion" $DT
fi
node "$SITE/scripts/archive-autorender/metro.mjs" stop "$PIDFILE"
trap - EXIT

# 2. The items alone and "See it worn": the app's lib/avatar bundled with esbuild, no Metro (archive-item-art/run.sh).
WEARS="$(python3 - "$WORK/new.json" <<'PY'
import json, re, sys
print(sum(1 for c in json.load(open(sys.argv[1]))['copies'] if re.match(r'(hat|glasses|outfit|accessory|background)_', c['item_code'])))
PY
)"
if [ "$WEARS" -gt 0 ]; then
  say "items alone and worn ($WEARS)"
  HERE="$SITE/scripts/archive-item-art"
  rm -rf "$WORK/app" "$WORK/r2" "$WORK/r3"
  mkdir -p "$WORK/app" "$WORK/r2" "$WORK/r3"
  tar -C "$APP" -cf - lib localization/translations/uniqueCodenames.ts localization/languages.ts | tar -x -C "$WORK/app"
  cp "$HERE/entry.ts" "$WORK/app/entry.ts"
  node -e "require('$SITE/node_modules/esbuild').build({entryPoints:['$WORK/app/entry.ts'],bundle:true,format:'esm',platform:'neutral',alias:{'@':'$WORK/app'},outfile:'$WORK/noir.mjs',logLevel:'warning',external:['react','react-native','@react-native-async-storage/async-storage']}).catch(e=>{console.error(e);process.exit(1)})"
  export NOIR_BUNDLE="$WORK/noir.mjs"
  PLATES='#8e99ae,#e8b64c,#5a8f6a' node "$HERE/bust.mjs" "$WORK/r2" 1000 "$WORK/new.json"
  python3 "$HERE/mask.py" "$WORK/r2" > /dev/null
  node "$HERE/layers.mjs" "$WORK/r3" "$WORK/new.json" 1200 > /dev/null
  python3 "$HERE/finish.py" "$WORK/r2" "$WORK/r3" > /dev/null
  python3 "$HERE/webp.py" "$WORK/r2" "$WORK/r3" "$OUT/archive"
fi
# Black Diamond's border alone, lifted off its scene (border.py reads <out>/archive/scene, writes <out>/archive/item).
if ls "$OUT/archive/scene/"*frame_black_diamond* > /dev/null 2>&1; then
  say "border alone"
  python3 "$SITE/scripts/archive-item-art/border.py" "$OUT/archive"
fi

# 3. The link-preview cards from the pictures just drawn.
say "cards"
KEYS="$(python3 -c "import json,sys; print(','.join(json.load(open(sys.argv[1]))['keys']))" "$WORK/plan.json")"
python3 "$SITE/scripts/og-cards/make.py" --only a --overlay "$OUT" --keys "$KEYS" --out "$OUT/og"
say "done"
