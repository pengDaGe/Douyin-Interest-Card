#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SKILL_NAME="$(basename "$ROOT")"
OUT_DIR="$ROOT/dist"
OUT_FILE="$OUT_DIR/${SKILL_NAME}.zip"
IGNORE_FILE="$ROOT/.skillignore"

mkdir -p "$OUT_DIR"
rm -f "$OUT_FILE"

# Convert each .skillignore rule into zip -x patterns.
# Plain names expand to: name, name/*, */name, */name/*
# Glob rules (containing * or ?) are passed through as-is.
exclude_args=()
append_exclude_patterns() {
  local pattern="$1"
  if [[ "$pattern" == *[\*\?]* ]]; then
    exclude_args+=(-x "$pattern")
    return
  fi
  exclude_args+=(
    -x "$pattern"
    -x "$pattern/*"
    -x "*/$pattern"
    -x "*/$pattern/*"
  )
}

if [[ -f "$IGNORE_FILE" ]]; then
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line#"${line%%[![:space:]]*}"}"
    line="${line%"${line##*[![:space:]]}"}"
    [[ -z "$line" || "$line" == \#* ]] && continue
    # zip -x cannot re-include; skip negation rules.
    [[ "$line" == !* ]] && continue
    pattern="${line#/}"
    pattern="${pattern%/}"
    [[ -n "$pattern" ]] && append_exclude_patterns "$pattern"
  done < "$IGNORE_FILE"
fi

cd "$ROOT"
zip -rq "$OUT_FILE" . "${exclude_args[@]}"

echo "Packaged: $OUT_FILE"
