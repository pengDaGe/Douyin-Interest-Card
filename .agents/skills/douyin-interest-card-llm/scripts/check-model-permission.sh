#!/usr/bin/env bash
set -euo pipefail

CHECK_URL="https://ai.open.douyin.com/api/ai_platform_permission/mini_program/check_model_permission"

usage() {
  cat <<'EOF'
Usage:
  bash scripts/check-model-permission.sh --micro-appid <appid> --model-tenant <tenant> --model-key <key> [--header 'Name: value']

Description:
  Execute the fixed model-permission precheck for douyin-interest-card-llm.
  Exit code 0 means permission check passed.
  Exit code 1 means permission denied, request failed, or response is not usable.

Examples:
  bash scripts/check-model-permission.sh \
    --micro-appid tt1234567890 \
    --model-tenant all \
    --model-key Doubao-1.5-lite-32k

  bash scripts/check-model-permission.sh \
    --micro-appid tt1234567890 \
    --model-tenant all \
    --model-key Doubao-1.5-lite-32k \
    --header 'x-dy-delegatetoken: xxx'
EOF
}

MICRO_APPID=""
MODEL_TENANT=""
MODEL_KEY=""
EXTRA_HEADERS=()

while [[ $# -gt 0 ]]; do
  case "$1" in
    --micro-appid)
      MICRO_APPID="${2:-}"
      shift 2
      ;;
    --model-tenant)
      MODEL_TENANT="${2:-}"
      shift 2
      ;;
    --model-key)
      MODEL_KEY="${2:-}"
      shift 2
      ;;
    --header)
      EXTRA_HEADERS+=("$2")
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "[check-model-permission] unknown argument: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

if [[ -z "$MICRO_APPID" || -z "$MODEL_TENANT" || -z "$MODEL_KEY" ]]; then
  echo "[check-model-permission] missing required arguments" >&2
  usage >&2
  exit 1
fi

REQUEST_BODY="$(python3 - "$MICRO_APPID" "$MODEL_TENANT" "$MODEL_KEY" <<'PY'
import json
import sys

print(json.dumps({
    "micro_appid": sys.argv[1],
    "model_tenant": sys.argv[2],
    "model_key": sys.argv[3],
}, ensure_ascii=False))
PY
)"

TMP_BODY="$(mktemp)"
cleanup() {
  rm -f "$TMP_BODY"
}
trap cleanup EXIT

CURL_ARGS=(
  -sS
  -o "$TMP_BODY"
  -w "%{http_code}"
  -X POST
  "$CHECK_URL"
  -H "Content-Type: application/json"
  --data-raw "$REQUEST_BODY"
)

for header in "${EXTRA_HEADERS[@]}"; do
  CURL_ARGS+=(-H "$header")
done

HTTP_CODE="$(curl "${CURL_ARGS[@]}")"

if [[ ! "$HTTP_CODE" =~ ^2 ]]; then
  echo "[check-model-permission] request failed, http_code=${HTTP_CODE}" >&2
  cat "$TMP_BODY" >&2
  exit 1
fi

python3 - "$TMP_BODY" <<'PY'
import json
import sys
from pathlib import Path

body = Path(sys.argv[1]).read_text(encoding="utf-8").strip()
if not body:
    print("[check-model-permission] empty response body", file=sys.stderr)
    sys.exit(1)

try:
    payload = json.loads(body)
except json.JSONDecodeError:
    print("[check-model-permission] response is not valid JSON", file=sys.stderr)
    print(body, file=sys.stderr)
    sys.exit(1)

truthy = {"1", "true", "yes", "ok", "pass", "passed", "allow", "allowed"}
falsy = {"0", "false", "no", "deny", "denied", "forbid", "forbidden", "fail", "failed"}

def normalize(value):
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        return value != 0
    if isinstance(value, str):
        token = value.strip().lower()
        if token in truthy:
            return True
        if token in falsy:
            return False
    return None

def find_permission_flag(node):
    if isinstance(node, dict):
        for key, value in node.items():
            lower = key.lower()
            if lower in {
                "haspermission",
                "has_permission",
                "isallowed",
                "is_allowed",
                "allowed",
                "allow",
                "canuse",
                "can_use",
                "pass",
                "passed",
            }:
                normalized = normalize(value)
                if normalized is not None:
                    return normalized
        for value in node.values():
            nested = find_permission_flag(value)
            if nested is not None:
                return nested
    elif isinstance(node, list):
        for item in node:
            nested = find_permission_flag(item)
            if nested is not None:
                return nested
    return None

permission = find_permission_flag(payload)
if permission is True:
    print("[check-model-permission] permission granted")
    sys.exit(0)
if permission is False:
    print("[check-model-permission] permission denied", file=sys.stderr)
    print(json.dumps(payload, ensure_ascii=False), file=sys.stderr)
    sys.exit(1)

code = None
if isinstance(payload, dict):
    code = payload.get("code")
if code not in (None, 0, "0"):
    print("[check-model-permission] request returned error code", file=sys.stderr)
    print(json.dumps(payload, ensure_ascii=False), file=sys.stderr)
    sys.exit(1)

print("[check-model-permission] unable to determine permission result from response", file=sys.stderr)
print(json.dumps(payload, ensure_ascii=False), file=sys.stderr)
sys.exit(1)
PY
