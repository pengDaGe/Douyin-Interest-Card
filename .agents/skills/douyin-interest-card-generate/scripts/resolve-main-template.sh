#!/usr/bin/env bash
# Resolve the only packaged main-app template unless the caller selected one.
resolve_main_template() {
  local skill_dir="$1" requested="${2:-}" candidate selected=""
  if [[ -n "$requested" ]]; then
    selected="$skill_dir/templates/$requested"
    if [[ ! -f "$selected/package.json" ]]; then
      echo "ERROR: requested main-app template is missing from the packaged Skill: $selected. This is a Skill packaging defect, not a project change." >&2
      return 3
    fi
  else
    for candidate in "$skill_dir"/templates/*; do
      [[ -f "$candidate/package.json" && -f "$candidate/config/index.ts" ]] || continue
      if [[ -n "$selected" ]]; then
        echo "ERROR: packaged Skill contains both main-app templates; pass --main-template microapp-lynx|taro." >&2
        return 3
      fi
      selected="$candidate"
    done
    if [[ -z "$selected" ]]; then
      echo "ERROR: packaged Skill is missing its main-app template directory. This is a Skill packaging defect, not a project change." >&2
      return 3
    fi
  fi
  printf '%s\n' "$selected"
}
