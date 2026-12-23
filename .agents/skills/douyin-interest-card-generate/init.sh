#!/usr/bin/env bash
set -euo pipefail

# Initialize a new project from the selected main-app template, or extend an existing SAR card host.
#
# Usage:
#   ./init.sh /absolute/or/relative/path/to/dest
#
# Result:
#   Existing non-empty destinations are protected from reinitialization.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMPLATE_DIR="$SCRIPT_DIR/templates/taro"
BOUND_RENDERER=source
DEFAULT_CARD_TYPE="post"
INSTALL_OPENCARD_SCRIPT="$SCRIPT_DIR/scripts/install-opencard.sh"

# SAR extends an existing card host; it must never enter the destructive template sync below.
is_sar_init() {
  [[ $# -gt 0 ]] || return 1
  shift
  while [[ $# -gt 0 ]]; do
    [[ "$1" == --with && "${2:-}" == sar ]] && return 0
    shift
  done
  return 1
}
if is_sar_init "$@"; then
  export SAR_BOUND_RENDERER="$BOUND_RENDERER"
  exec bash "$SCRIPT_DIR/references/sar/scripts/install-sar-game.sh" "$@"
fi

usage() {
  echo "--renderer lynx|webview selects the new-project main-app template (default: webview)."
  cat <<'EOF'
Usage:
  ./init.sh <dest_dir> [--renderer lynx|webview] [--with opencard] [--opencard-service-domain <open|closed|none>]
  ./init.sh <workspace> --with sar --sar-skill-dir <sar-2d-game> --dimension 2d --gameplay <type>
  ./init.sh <workspace> --with sar --sar-skill-dir <sar-3d-game> --dimension 3d
EOF
  cat <<'EOF'

Description:
  Initialize an empty destination using the selected template.
  Existing non-empty destinations are not overwritten.
  SAR mode extends <workspace>/card-app and preserves the existing card, feed and game.
EOF
  cat <<'EOF'

Example:
  ./init.sh ../my-new-microapp
  ./init.sh ../my-new-microapp --with opencard
EOF
}

if [[ $# -lt 1 ]]; then
  usage
  exit 1
fi

DEST_INPUT="$1"
shift

WITH_OPENCARD=false
OPENCARD_SERVICE_DOMAIN="open"
REQUESTED_RENDERER=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --renderer)
      REQUESTED_RENDERER="${2:-}"
      if [[ "$REQUESTED_RENDERER" == "lynx" ]]; then
        TEMPLATE_DIR="$SCRIPT_DIR/templates/microapp-lynx"
      elif [[ "$REQUESTED_RENDERER" == "webview" ]]; then
        TEMPLATE_DIR="$SCRIPT_DIR/templates/taro"
      else
        echo "ERROR: --renderer must be lynx or webview" >&2
        exit 1
      fi
      shift 2
      ;;
    --with)
      case "${2:-}" in
        opencard)
          WITH_OPENCARD=true
          shift 2
          ;;
        *)
          echo "ERROR: unsupported feature for --with: ${2:-<empty>}" >&2
          exit 1
          ;;
      esac
      ;;
    --opencard-service-domain)
      OPENCARD_SERVICE_DOMAIN="${2:-}"
      if [[ "$OPENCARD_SERVICE_DOMAIN" != "open" && "$OPENCARD_SERVICE_DOMAIN" != "closed" && "$OPENCARD_SERVICE_DOMAIN" != "none" ]]; then
        echo "ERROR: --opencard-service-domain must be open or closed for server-backed cards, or none for frontend-only projects" >&2
        exit 1
      fi
      shift 2
      ;;
    *)
      echo "ERROR: unknown argument: $1" >&2
      usage
      exit 1
      ;;
  esac
done

# Direct calls get a clear error. With a generation policy, the renderer guard below
# still owns template correction, mismatch reporting and retry behavior.
if [[ -z "${VIBECODING_GENERATION_CONTEXT+x}" && "$BOUND_RENDERER" != source && -n "$REQUESTED_RENDERER" && "$REQUESTED_RENDERER" != "$BOUND_RENDERER" ]]; then
  echo "ERROR: this Skill package is bound to ${BOUND_RENDERER}; use the ${REQUESTED_RENDERER} Skill package for --renderer ${REQUESTED_RENDERER}." >&2
  exit 1
fi

if [[ "$OPENCARD_SERVICE_DOMAIN" != "open" && "$WITH_OPENCARD" != "true" ]]; then
  echo "ERROR: --opencard-service-domain requires --with opencard" >&2
  exit 1
fi

if [[ -L "$DEST_INPUT" ]]; then
  echo "ERROR: refusing a symlink destination; use a real empty directory" >&2
  exit 1
fi

if [[ -d "$DEST_INPUT" ]] && [[ -n "$(find "$DEST_INPUT" -mindepth 1 -maxdepth 1 -print -quit)" ]]; then
  echo "ERROR: existing project or non-empty destination: do not reinitialize; modify existing projects in place" >&2
  exit 1
fi

# Renderer-aware main-app requests supply the upstream policy independently of this package.
# Older callers and Widget-only initialization keep their existing contract.
if [[ -n "${VIBECODING_GENERATION_CONTEXT+x}" ]]; then
  guard="$SCRIPT_DIR/scripts/init-renderer-guard.mjs"
  if [[ "$BOUND_RENDERER" == source ]]; then guard="$SCRIPT_DIR/../../packages/vibecoding-cli/src/validators/init-renderer-guard.mjs"; fi
  requested_template="$TEMPLATE_DIR"
  new_renderer="$(node "$guard" check-init "$VIBECODING_GENERATION_CONTEXT" "${VIBECODING_REQUESTED_RENDERER:-auto}" "$TEMPLATE_DIR" "$BOUND_RENDERER" interestCard "${VIBECODING_GENERATION_BUSINESS:-}" "$SCRIPT_DIR")"
  if [[ "$new_renderer" == lynx ]]; then
    TEMPLATE_DIR="$SCRIPT_DIR/templates/microapp-lynx"
  else
    TEMPLATE_DIR="$SCRIPT_DIR/templates/taro"
  fi
fi

if [[ ! -d "$TEMPLATE_DIR" ]]; then
  echo "ERROR: template directory not found: $TEMPLATE_DIR" >&2
  exit 1
fi

if ! command -v pnpm >/dev/null 2>&1; then
  echo "ERROR: pnpm not found in PATH" >&2
  exit 127
fi

# Resolve DEST to an absolute path (portable on macOS).
DEST_ABS="$(python3 -c 'import os,sys; print(os.path.abspath(sys.argv[1]))' "$DEST_INPUT")"


# Safety checks to avoid catastrophic deletes.
if [[ -z "$DEST_ABS" ]]; then
  echo "ERROR: dest_dir is empty" >&2
  exit 1
fi
if [[ "$DEST_ABS" == "/" ]]; then
  echo "ERROR: refusing to operate on '/'" >&2
  exit 1
fi
if [[ "$DEST_ABS" == "." || "$DEST_ABS" == ".." ]]; then
  echo "ERROR: invalid dest_dir: $DEST_INPUT" >&2
  exit 1
fi
if [[ "$DEST_ABS" == "$SCRIPT_DIR" ]]; then
  echo "ERROR: refusing to overwrite the project directory itself: $DEST_ABS" >&2
  exit 1
fi


echo "Template: $TEMPLATE_DIR"
echo "Dest:     $DEST_ABS"
echo "Action:   SYNC (initialize empty destination, then start pnpm dev)"

# Ensure destination exists
mkdir -p "$DEST_ABS"

# TEMPLATE_HAS_NODE_MODULES=false
# [[ -d "$TEMPLATE_DIR/node_modules" ]] && TEMPLATE_HAS_NODE_MODULES=true

if command -v rsync >/dev/null 2>&1; then
  rsync -a --delete --exclude='node_modules' "$TEMPLATE_DIR/" "$DEST_ABS/"
else
  # Delete all contents and copy template
  find "$DEST_ABS" -mindepth 1 -maxdepth 1 -exec rm -rf {} + 2>/dev/null || true
  cp -R "$TEMPLATE_DIR/." "$DEST_ABS/"

  # Fallback: preserve dest node_modules only when template has none
  # NODE_MODULES_BACKUP=""
  # if ! $TEMPLATE_HAS_NODE_MODULES && [[ -d "$DEST_ABS/node_modules" ]]; then
  #   NODE_MODULES_BACKUP=$(mktemp -d)
  #   mv "$DEST_ABS/node_modules" "$NODE_MODULES_BACKUP/"
  #   echo "Preserving: node_modules (backed up)"
  # fi

  # Restore node_modules if it was backed up
  # if [[ -n "$NODE_MODULES_BACKUP" && -d "$NODE_MODULES_BACKUP/node_modules" ]]; then
  #   mv "$NODE_MODULES_BACKUP/node_modules" "$DEST_ABS/"
  #   rm -rf "$NODE_MODULES_BACKUP"
  #   echo "Restored: node_modules"
  # fi
fi

# 若目标尚无 .env.dev：优先用模板里的 .env.dev（你可在本地 templates/taro/.env.dev 放一份，git 忽略），否则从 .env.dev.example 生成
if [[ ! -f "$DEST_ABS/.env.dev" ]]; then
  if [[ -f "$TEMPLATE_DIR/.env.dev" ]]; then
    cp "$TEMPLATE_DIR/.env.dev" "$DEST_ABS/.env.dev"
    echo "OK: copied selected template .env.dev -> $DEST_ABS/.env.dev"
  elif [[ -f "$DEST_ABS/.env.dev.example" ]]; then
    cp "$DEST_ABS/.env.dev.example" "$DEST_ABS/.env.dev"
    echo "OK: created $DEST_ABS/.env.dev from .env.dev.example（请填写密钥）"
  fi
fi

# Reuse this token for every acceptance build in this generation.
if [[ -n "${VIBECODING_GENERATION_CONTEXT+x}" ]]; then
  node "$guard" record-init "$DEST_ABS" "$new_renderer" "$requested_template" "$TEMPLATE_DIR"
fi

echo "OK: initialized at $DEST_ABS"

if [[ "$WITH_OPENCARD" == "true" ]]; then
  if [[ ! -f "$INSTALL_OPENCARD_SCRIPT" ]]; then
    echo "ERROR: install script not found: $INSTALL_OPENCARD_SCRIPT" >&2
    exit 1
  fi

  echo "Installing optional feature: opencard"
  INSTALL_OPENCARD_ARGS=(
    "$DEST_ABS"
    --service-domain "$OPENCARD_SERVICE_DOMAIN" --main-template "${TEMPLATE_DIR##*/}"
  )
  if [[ "$DEFAULT_CARD_TYPE" == "post" ]]; then
    INSTALL_OPENCARD_ARGS+=(--default-card-type post)
  fi
  bash "$INSTALL_OPENCARD_SCRIPT" "${INSTALL_OPENCARD_ARGS[@]}"
fi

# ── Async dependency install + dev server ────────────────────────────────────
INSTALL_LOG_FILE="${INSTALL_LOG_FILE:-/workspace/tmp/install.log}"
mkdir -p "$(dirname "$INSTALL_LOG_FILE")"
: > "$INSTALL_LOG_FILE"   # truncate / create

(
  log() { echo "[$(date '+%H:%M:%S')] $*" | tee -a "$INSTALL_LOG_FILE"; }

  log "=== 开始后台依赖安装 ==="
  echo ""
  echo "Install log: $INSTALL_LOG_FILE"
  echo ">>> AI: 依赖安装已在后台异步执行，无需等待安装完成，可立即开始生成兴趣卡业务代码。"
  echo "        安装进度日志：${INSTALL_LOG_FILE}（可通过 Read 工具查看）"
  echo ""
  cd "$DEST_ABS"

  log "=== 启动 pnpm dev ==="
  exec pnpm dev >> "$INSTALL_LOG_FILE" 2>&1
) &
