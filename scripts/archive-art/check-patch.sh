#!/bin/sh
# Does scripts/archive-art/standard-agents-1111.patch still apply to the app? (archive-pictures-1124: the Nov 11 patch
# stopped applying once CelebrationPreview changed, and both the hand runs and .github/workflows/archive-art.yml apply it.)
#   scripts/archive-art/check-patch.sh <app repo> <ref> [<ref> ...]
# Light: git show of the patched files into a temp folder and git apply --check (no checkout, no Metro). Exit 1 if any
# ref fails.
set -eu
APP="$1"; shift
PATCH="$(cd "$(dirname "$0")" && pwd)/standard-agents-1111.patch"
FILES="$(grep '^diff --git' "$PATCH" | awk '{print $3}' | sed 's#^a/##')"
bad=0
for REF in "$@"; do
  D="$(mktemp -d "${TMPDIR:-/tmp}/aa-patch.XXXXXX")"
  for f in $FILES; do
    if git -C "$APP" cat-file -e "$REF:$f" 2>/dev/null; then
      mkdir -p "$D/$(dirname "$f")"
      git -C "$APP" show "$REF:$f" > "$D/$f"
    fi
  done
  if (cd "$D" && git init -q && git apply --check "$PATCH"); then echo "$REF: applies"; else echo "$REF: DOES NOT APPLY"; bad=1; fi
  rm -r -- "${D:?}"
done
exit $bad
