#!/usr/bin/env bash
# The archive-art job in one go (uq-autorender-1115): plan, draw, upload. The GitHub workflow
# (.github/workflows/archive-art.yml) runs the same three steps; this is the Mac's way to run them by hand (a backup
# when the workflow is down, or a --force redraw after an app update changes an item's art):
#   scripts/archive-autorender/run.sh <app checkout, patch applied> --dest fn:<url>|dir:<folder> [plan.mjs options]
# On the Mac, wrap it: .claude/handoff/scratchpad/tools/heavyslot.sh run archive-art -- scripts/archive-autorender/run.sh ...
set -euo pipefail
APP="$1"; shift
[ "${1:-}" = "--dest" ] || { echo "usage: run.sh <app checkout> --dest fn:<url>|dir:<folder> [plan options]" >&2; exit 2; }
DEST="$2"; shift 2
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="${ARCHIVE_ART_WORK:-$(mktemp -d "${TMPDIR:-/tmp}/archive-art.XXXXXX")}"
mkdir -p "$WORK"
echo "work: $WORK"
node "$HERE/plan.mjs" "$WORK" "$@"
COUNT="$(python3 -c "import json,sys; print(len(json.load(open(sys.argv[1]))['keys']))" "$WORK/plan.json")"
[ "$COUNT" -gt 0 ] || { echo "nothing new"; exit 0; }
"$HERE/render.sh" "$APP" "$WORK" "$WORK/out"
node "$HERE/upload.mjs" "$WORK" "$WORK/out" --dest "$DEST"
