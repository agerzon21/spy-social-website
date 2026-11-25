#!/bin/sh
# Re-draw the Archive's pictures (after Uniques are minted, or an app update changes an item's art):
#   scripts/archive-art/run.sh <app checkout with node_modules and qa/overflow/archiveArt.mjs> [cells.json | --missing]
# --missing (archive-pictures-1124): only the Uniques with no picture yet (cells.py), the catch-up after a night of mints;
# nothing new, it stops before Metro.
# Reads every Unique from the ledger function (one request), draws each with the app's own Unique tile in headless
# Chrome (the app's qa/overflow harness: its own Metro on 8441, stopped after), and writes public/archive/art/*.webp and
# index.json. A copy's picture never changes (its float is minted), so only new ones matter; the plain Legendaries
# (l-<item>) and the float page's examples (x-...) come from cells-base.json. Needs Playwright (PLAYWRIGHT_PATH) and
# Pillow. Heavy (a Metro build): mind the machine guard. Commit the new files with the site.
set -eu
APP="$1"
MISSING=0
CELLS=""
if [ "${2:-}" = "--missing" ]; then MISSING=1; else CELLS="${2:-}"; fi
SITE="$(cd "$(dirname "$0")/../.." && pwd)"
URL="$(grep -h "^VITE_SUPABASE_URL=" "$SITE"/.env* 2>/dev/null | head -1 | cut -d= -f2- || true)"
URL="${URL:-https://ajobkfasquywiawjfdxg.supabase.co}"
WORK="$(mktemp -d "$SITE/scripts/archive-art/.work.XXXXXX")"
trap 'rm -rf "$WORK"' EXIT
if [ -n "$CELLS" ]; then cp "$CELLS" "$WORK/cells.json"; else
  curl -sf "${URL%/}/functions/v1/ledger?op=uniques" -o "$WORK/uniques.json"
  if [ "$MISSING" = 1 ]; then
    N="$(python3 "$SITE/scripts/archive-art/cells.py" "$WORK/uniques.json" "$SITE/scripts/archive-art/cells-base.json" "$WORK/cells.json" --missing "$SITE/public/archive/art/index.json")"
    echo "$N Uniques without a picture"
    [ "$N" = 0 ] && exit 0
  else
    python3 "$SITE/scripts/archive-art/cells.py" "$WORK/uniques.json" "$SITE/scripts/archive-art/cells-base.json" "$WORK/cells.json" >/dev/null
  fi
fi
(cd "$APP" && OVERFLOW_WORK="${OVERFLOW_WORK:-$APP/../archive-art-ovf}" node qa/overflow/archiveArt.mjs "$WORK/cells.json" "$WORK/png" --port 8441)
python3 "$SITE/scripts/archive-art/webp.py" "$WORK/png" "$SITE/public/archive/art"
