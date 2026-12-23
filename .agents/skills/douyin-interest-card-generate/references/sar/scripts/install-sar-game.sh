#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
[[ $# -ge 1 ]] || { echo 'Usage: init.sh <workspace> --with sar --sar-skill-dir <skill-root> [--dimension 2d|3d] [--gameplay <2d-type>]' >&2; exit 1; }
WORKSPACE_ROOT="$(python3 -c 'import os,sys; print(os.path.abspath(sys.argv[1]))' "$1")"
shift
SAR_SKILL_DIR=""
GAMEPLAY=""
DIMENSION="2d"
while [[ $# -gt 0 ]]; do
  case "$1" in
    --with) [[ "${2:-}" == sar ]] || { echo 'Initialize opencard separately before SAR integration' >&2; exit 1; }; shift 2 ;;
    --sar-skill-dir) SAR_SKILL_DIR="${2:?Missing skill directory}"; shift 2 ;;
    --gameplay) GAMEPLAY="${2:?Missing gameplay}"; shift 2 ;;
    --dimension) DIMENSION="${2:?Missing dimension}"; shift 2 ;;
    *) echo "Unknown argument: $1" >&2; exit 1 ;;
  esac
done
[[ -n "$SAR_SKILL_DIR" ]] || { echo '--sar-skill-dir is required' >&2; exit 1; }
case "$DIMENSION" in
  2d) [[ -n "$GAMEPLAY" ]] || { echo '--gameplay is required for 2d' >&2; exit 1; }; SAR_CLI_EXTENSION=py ;;
  3d) [[ -z "$GAMEPLAY" ]] || { echo '3d uses its own project template; do not pass --gameplay' >&2; exit 1; }; SAR_CLI_EXTENSION=mjs ;;
  *) echo '--dimension must be 2d or 3d' >&2; exit 1 ;;
esac

sar_init_error() {
  printf 'ERROR [%s]: %s\n%s\n' "$1" "$2" "$3" >&2
  exit 1
}

SAR_SKILL_DIR="$(python3 -c 'import os,sys; print(os.path.abspath(sys.argv[1]))' "$SAR_SKILL_DIR")"
[[ -d "$SAR_SKILL_DIR" ]] || sar_init_error SAR_SKILL_PATH \
  "Skill directory not found: $SAR_SKILL_DIR" \
  'Resolve sar-2d-game or sar-3d-game from the current Skill catalog/loading result; use its actual CLI root, not the sar_game project.'
SAR_SKILL_DIR="$(cd "$SAR_SKILL_DIR" && pwd)"
for file in "scripts/init-project.$SAR_CLI_EXTENSION" "scripts/build-project.$SAR_CLI_EXTENSION"; do
  [[ -f "$SAR_SKILL_DIR/$file" ]] || sar_init_error SAR_SKILL_CLI \
    "Required CLI file not found: $SAR_SKILL_DIR/$file" \
    'Check the loaded game Skill root and version, then retry.'
done

CARD_APP_DIR="$WORKSPACE_ROOT/card-app"
[[ -e "$CARD_APP_DIR" ]] || sar_init_error CARD_HOST_MISSING \
  "Host directory not found: $CARD_APP_DIR" \
  'Confirm the workspace root; initialize a new host only when truly absent.'
for file in package.json config/index.ts opencard/package.json; do
  [[ -f "$CARD_APP_DIR/$file" ]] || sar_init_error CARD_HOST_INCOMPLETE \
    "Required host file not found: $CARD_APP_DIR/$file" \
    "Add only the missing integration using $SCRIPT_DIR/../../common/legacy-project-compatibility.md; preserve business code, identity and service domain."
done
# Reject a mismatched package before installing the game or changing the host.
if [[ "${SAR_BOUND_RENDERER:-source}" == webview ]] && grep -q 'createLynxMiniappTaroConfig' "$CARD_APP_DIR/config/index.ts"; then
  sar_init_error SAR_RENDERER_MISMATCH 'The existing Lynx project requires the Lynx Skill.' 'Load the Lynx Skill and retry.'
fi
# Base initialization does not produce Feed configuration. Repair it in place.
[[ -s "$CARD_APP_DIR/feed/feed-card.json" ]] || sar_init_error FEED_CONFIG_REQUIRED \
  "Feed configuration is missing or empty: $CARD_APP_DIR/feed/feed-card.json" \
  "Follow $SCRIPT_DIR/../../opencard/feed-card-shell.md, run pnpm validate-feed-card in $CARD_APP_DIR, then retry; do not rerun base init.sh or use placeholder data."

[[ ! -L "$CARD_APP_DIR" && ! -L "$WORKSPACE_ROOT/sar_game" ]] || { echo 'Host/game directories must not be symlinks' >&2; exit 1; }
command -v pnpm >/dev/null
command -v npm >/dev/null

# Sourcing runs only the initial checks.
if [[ "${BASH_SOURCE[0]}" != "$0" ]]; then return 0; fi

# Existing games are resumed, never reinitialized over user work.
if [[ -e "$WORKSPACE_ROOT/sar_game" ]]; then
  [[ -f "$WORKSPACE_ROOT/sar_game/package.json" ]] || { echo 'Existing sar_game is missing package.json' >&2; exit 1; }
elif [[ "$DIMENSION" == 3d ]]; then
  node "$SAR_SKILL_DIR/scripts/init-project.mjs" "$WORKSPACE_ROOT/sar_game"
else
  python3 "$SAR_SKILL_DIR/scripts/init-project.py" --target "$WORKSPACE_ROOT/sar_game" --gameplay "$GAMEPLAY"
fi
# Both external game Skills must provide independent fullapp/card entries.
node --input-type=module - "$WORKSPACE_ROOT/sar_game" <<'JS'
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
const game = process.argv[2];
const pkg = JSON.parse(await readFile(path.join(game, 'package.json'), 'utf8'));
for (const view of ['fullapp', 'card']) {
  await access(path.join(game, 'src', view, 'main.ts'));
  if (!pkg.scripts?.[`build:${view}:taro`]) throw new Error(`Missing build:${view}:taro; load the external dual-entry game Skill`);
}
JS
(cd "$WORKSPACE_ROOT/sar_game" && npm install --registry=https://bnpm.byted.org/ --cache=/tmp/sar-npm-cache)
node "$SCRIPT_DIR/card/run-sdk.mjs" init "$WORKSPACE_ROOT/sar_game" "$CARD_APP_DIR" --component-only
printf '%s\n' "$SAR_SKILL_DIR" > "$CARD_APP_DIR/.sar-skill-dir"
if ! grep -qxF '/.sar-skill-dir' "$CARD_APP_DIR/.gitignore" 2>/dev/null; then
  printf '\n/.sar-skill-dir\n' >> "$CARD_APP_DIR/.gitignore"
fi
if [[ ! -f "$CARD_APP_DIR/config/component_sar_game.ts" ]]; then
  cp "$SCRIPT_DIR/fullapp/component_sar_game.ts" "$CARD_APP_DIR/config/component_sar_game.ts"
fi
if grep -q 'createLynxMiniappTaroConfig' "$CARD_APP_DIR/config/index.ts"; then
  # The Lynx adapter uses the host's TypeScript parser.
  (cd "$CARD_APP_DIR" && pnpm install)
  bash "$SCRIPT_DIR/fullapp/replace_index.sh" "$WORKSPACE_ROOT"
else
  bash "$SCRIPT_DIR/fullapp/replace_index.sh" "$WORKSPACE_ROOT"
  (cd "$CARD_APP_DIR" && pnpm install)
fi
bash "$SCRIPT_DIR/build-sar-game.sh" "$WORKSPACE_ROOT" --view fullapp
(cd "$WORKSPACE_ROOT/sar_game" && npm run build:card:taro)
# card-app's preview server belongs to the existing interest-card workflow; do not start a duplicate.
echo "Initialized fullapp host and built the card game artifact. Run build-sar-game.sh <workspace> --view all to sync the Card component and connect its page; preview projectKey remains card-app"
