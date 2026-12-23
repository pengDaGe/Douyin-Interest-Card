#!/usr/bin/env bash
set -euo pipefail

WORKSPACE_ROOT="$(cd "${1:?Expected workspace root}" && pwd)"
CARD_APP_DIR="$WORKSPACE_ROOT/card-app"
SAR_GAME_DIR="$WORKSPACE_ROOT/sar_game"

(cd "$SAR_GAME_DIR" && npm run build:fullapp:taro)
OUTPUT="$SAR_GAME_DIR/dist/taro-component/src"
[[ -s "$OUTPUT/index.tsx" && -s "$OUTPUT/assets/main.js" ]] || { echo 'Game component output is incomplete' >&2; exit 1; }
DEST="$CARD_APP_DIR/src/components/sar-game"
mkdir -p "$(dirname "$DEST")"
STAGE="$(mktemp -d "$(dirname "$DEST")/.sar-game.XXXXXX")"
trap 'rm -rf "$STAGE"' EXIT
cp -R "$OUTPUT/." "$STAGE/"
# Preserve the current host compatibility adaptation until the game exporter owns it.
python3 - "$STAGE" <<'PY'
from pathlib import Path
import json, sys
root = Path(sys.argv[1])
main = root / 'assets/main.js'
main.write_text(main.read_text().replace('"/assets/emcc-build', '"./assets/emcc-build'))
wasm = list((root / 'assets').glob('emcc-build-gl-*.wasm'))
if len(wasm) != 1:
    raise SystemExit('Expected one engine WASM artifact')
(root / 'assets/wasm-manifest.json').write_text(json.dumps({'file': wasm[0].name}) + '\n')
PY
if [[ -f "$CARD_APP_DIR/config/index.ts" ]] && grep -q 'createLynxMiniappTaroConfig' "$CARD_APP_DIR/config/index.ts"; then
  skill_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
  adapter="$skill_dir/scripts/sar-host.mjs"
  if [[ ! -f "$adapter" ]]; then adapter="$skill_dir/../../scripts/microapp-lynx/sar-host.mjs"; fi
  node "$adapter" sync "$CARD_APP_DIR" "$STAGE"
fi
[[ ! -L "$DEST" ]] || { echo 'Component target must not be a symlink' >&2; exit 1; }
rm -rf "$DEST"
mv "$STAGE" "$DEST"
