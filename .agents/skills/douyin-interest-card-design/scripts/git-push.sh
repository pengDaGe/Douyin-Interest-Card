#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
skip_publish=false
push_args=()

for argument in "$@"; do
  case "$argument" in
    --no-publish)
      skip_publish=true
      ;;
    *)
      push_args+=("$argument")
      ;;
  esac
done

if [ "$skip_publish" = true ]; then
  SKIP_PPE_SYNC=1 git -C "$repo_root" push "${push_args[@]}"
else
  git -C "$repo_root" push "${push_args[@]}"
fi
