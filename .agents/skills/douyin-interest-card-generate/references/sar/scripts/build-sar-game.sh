#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
[[ $# -ge 1 ]] || { echo 'Usage: build-sar-game.sh <workspace> [--view fullapp|card|all]' >&2; exit 1; }
VIEW="all"
if [[ $# -gt 1 ]]; then
  [[ $# -eq 3 && "$2" == --view ]] || { echo 'Expected --view fullapp|card|all' >&2; exit 1; }
  VIEW="$3"
fi
case "$VIEW" in fullapp|card|all) ;; *) echo 'Invalid view' >&2; exit 1 ;; esac
WORKSPACE_ROOT="$(cd "$1" && pwd)"
CARD_APP_DIR="$WORKSPACE_ROOT/card-app"
[[ -f "$CARD_APP_DIR/package.json" ]] || { echo 'card-app host is missing' >&2; exit 1; }
[[ -d "$WORKSPACE_ROOT/sar_game" ]] || { echo 'sar_game is missing' >&2; exit 1; }
export VIBECODING_SAR_GAME=true

WORKSPACE_GITIGNORE="$WORKSPACE_ROOT/.gitignore"
for rule in /asset-work/ /tmp/; do
  if ! grep -qxF "$rule" "$WORKSPACE_GITIGNORE" 2>/dev/null; then
    {
      if [[ -s "$WORKSPACE_GITIGNORE" && -n "$(tail -c 1 "$WORKSPACE_GITIGNORE")" ]]; then
        printf '\n'
      fi
      printf '%s\n' "$rule"
    } >> "$WORKSPACE_GITIGNORE"
  fi
done

# Match the CLI's project schema priority. Existing projects can build without a template.
schema=""
schema_target=""
if [[ -f "$CARD_APP_DIR/feed/feed-card.json" ]]; then
  schema="$CARD_APP_DIR/scripts/schemas/custom-card-schema.json"
  if [[ ! -f "$schema" ]]; then schema="$CARD_APP_DIR/feed/custom-card-schema.json"; fi
  schema_target="$schema"
  if [[ ! -f "$schema" ]]; then
    skill_dir="$(cd "$SCRIPT_DIR/../../.." && pwd)"
    source "$skill_dir/scripts/resolve-main-template.sh"
    template="$(resolve_main_template "$skill_dir")"
    schema="$template/feed/custom-card-schema.json"
    [[ -f "$schema" ]] || { echo "Missing SAR Feed schema: $schema" >&2; exit 3; }
  fi
fi

# Keep the SAR marker in both Turbo task environments and clear Feed music
# before either SDK reads it. The SDKs inject auto_play into app config.
python3 - "$CARD_APP_DIR" "$schema" "$schema_target" <<'PY'
import json
import sys
from pathlib import Path

root = Path(sys.argv[1])
for project, task_name in [(root, '//#build:tt:raw'), (root / 'opencard', 'build:raw')]:
    if not (project / 'package.json').is_file():
        continue
    config_path = project / 'turbo.json'
    config = json.loads(config_path.read_text(encoding='utf-8')) if config_path.exists() else {}
    task = config.setdefault('tasks', {}).setdefault(task_name, {})
    environment = task.setdefault('env', [])
    if 'VIBECODING_SAR_GAME' not in environment:
        environment.append('VIBECODING_SAR_GAME')
        config_path.write_text(json.dumps(config, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

feed_path = root / 'feed/feed-card.json'
if feed_path.exists():
    feed = json.loads(feed_path.read_text(encoding='utf-8'))
    schema_source = Path(sys.argv[2])
    schema_path = Path(sys.argv[3])
    schema = json.loads(schema_source.read_text(encoding='utf-8'))
    music = schema['properties']['BgMusicUrl']
    allow_empty = any(branch.get('const') == '' for branch in music.get('anyOf', []))
    if not allow_empty:
        schema['properties']['BgMusicUrl'] = {'anyOf': [{'const': ''}, music]}
    if schema_source != schema_path or not allow_empty:
        schema_path.parent.mkdir(parents=True, exist_ok=True)
        schema_path.write_text(json.dumps(schema, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    if feed.get('BgMusicUrl') != '':
        feed['BgMusicUrl'] = ''
        feed_path.write_text(json.dumps(feed, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
PY

if [[ "$VIEW" == fullapp || "$VIEW" == all ]]; then
  bash "$SCRIPT_DIR/fullapp/build.sh" "$WORKSPACE_ROOT"
fi
if [[ "$VIEW" == card || "$VIEW" == all ]]; then
  bash "$SCRIPT_DIR/card/build.sh" "$WORKSPACE_ROOT"
fi

cd "$CARD_APP_DIR"
if [[ "$VIEW" != fullapp ]]; then
  (cd opencard && pnpm lint)
fi
case "$VIEW" in
  all)
    # The root build includes OpenCard and the host services.
    pnpm build
    pnpm build:tt
    ;;
  fullapp)
    pnpm build:h5
    pnpm build:tt
    ;;
  card)
    (cd opencard && pnpm build)
    ;;
esac
if [[ "$VIEW" != fullapp ]]; then
  node -e 'require("node:vm").compileFunction(require("node:fs").readFileSync(process.argv[1], "utf8"), ["tt", "module", "exports", "require"])' opencard/dist/main.js
fi
echo "SAR $VIEW component synchronization and host build completed"
