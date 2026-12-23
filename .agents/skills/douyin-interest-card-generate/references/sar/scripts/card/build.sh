#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WORKSPACE_ROOT="$(cd "${1:?Expected workspace root}" && pwd)"
CARD_APP_DIR="$WORKSPACE_ROOT/card-app"
SAR_GAME_DIR="$WORKSPACE_ROOT/sar_game"

node "$SCRIPT_DIR/run-sdk.mjs" build "$SAR_GAME_DIR" "$CARD_APP_DIR"
