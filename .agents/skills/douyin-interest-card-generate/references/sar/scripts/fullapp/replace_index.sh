#!/usr/bin/env bash
set -euo pipefail

# SAR 游戏入口配置脚本：
# 1. card-app/config/index.ts 注入 withSarGameBuild
# 2. card-app/src/pages/index/index.tsx 替换为 SarGame 入口
# 3. card-app/src/pages/index/index.config.ts 设置自定义导航
#
# Usage:
#   replace_index.sh <workspace_root>

usage() {
  cat <<'EOF'
Usage:
  replace_index.sh <workspace_root>

Description:
  对 card-app 主应用做入口配置调整：
  1. config/index.ts 加入 import { withSarGameBuild } 并 wrap merge 返回值
  2. src/pages/index/index.tsx 替换为 SarGame 入口（Canvas 首帧即渲染；init 时序由 SarGame 内 waitPaintFrame 保证）
  3. src/pages/index/index.config.ts 设置 navigationStyle: 'custom'，保留其他字段

前置条件：
  - card-app/config/component_sar_game.ts 已存在（由 install-sar-game.sh 注入）
  - card-app/src/components/sar-game/ 已有 SAR 构建产物（或后续会拷贝）
EOF
}

if [[ $# -lt 1 ]]; then
  usage
  exit 1
fi

WORKSPACE_ROOT="$(python3 -c 'import os,sys; print(os.path.abspath(sys.argv[1]))' "$1")"
CARD_APP_DIR="${WORKSPACE_ROOT}/card-app"
CONFIG_FILE="${CARD_APP_DIR}/config/index.ts"
PAGE_FILE="${CARD_APP_DIR}/src/pages/index/index.tsx"
PAGE_CONFIG_FILE="${CARD_APP_DIR}/src/pages/index/index.config.ts"

# ─── 校验 ─────────────────────────────────────────────────────────────────────

if [[ ! -d "$CARD_APP_DIR" ]]; then
  echo "ERROR: card-app/ not found: $CARD_APP_DIR" >&2
  exit 1
fi

if [[ ! -f "$CONFIG_FILE" ]]; then
  echo "ERROR: config/index.ts not found: $CONFIG_FILE" >&2
  exit 1
fi

if [[ ! -f "${CARD_APP_DIR}/config/component_sar_game.ts" ]]; then
  echo "ERROR: component_sar_game.ts not found, run install-sar-game.sh first" >&2
  exit 1
fi

if grep -q 'createLynxMiniappTaroConfig' "$CONFIG_FILE"; then
  skill_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
  adapter="$skill_dir/scripts/sar-host.mjs"
  if [[ ! -f "$adapter" ]]; then adapter="$skill_dir/../../scripts/microapp-lynx/sar-host.mjs"; fi
  exec node "$adapter" init "$CARD_APP_DIR" "$skill_dir/templates"
fi

# ─── Step 1: patch config/index.ts ────────────────────────────────────────────

echo ">>> [1/2] Patching card-app/config/index.ts ..."

python3 - "$CONFIG_FILE" <<'PY'
import re
import sys

path = sys.argv[1]
text = open(path, encoding="utf-8").read()

if "withSarGameBuild" in text:
    print(f"  SKIP: withSarGameBuild already present in {path}")
    sys.exit(0)

# 插入 import
if './component_sar_game' not in text:
    anchors = [
        "import { createMicroappTaroConfig } from '@open-dy/vibecoding-sdk-taro/build/taro'",
        'import { viteInlineJsonPlugin } from "./plugins/vite-inline-json";',
    ]
    anchor = next((candidate for candidate in anchors if candidate in text), None)
    if anchor:
        text = text.replace(
            anchor,
            anchor + '\nimport { withSarGameBuild } from "./component_sar_game";',
            1,
        )
    else:
        # fallback: 在最后一个 import 后插入
        last_import = max(text.rfind('\nimport '), text.rfind('\nconst '))
        if last_import == -1:
            raise SystemExit("Cannot find suitable anchor for import in config/index.ts")
        eol = text.index('\n', last_import + 1)
        text = text[:eol+1] + 'import { withSarGameBuild } from "./component_sar_game";\n' + text[eol+1:]

# SDK 化模板通过 overrides 扩展；v0 模板继续兼容旧 merge() 返回值。
if "createMicroappTaroConfig({" in text:
    # Existing project overrides may contain arbitrary functions or spreads.
    # Refuse to overwrite them; the caller must compose the SAR wrapper explicitly.
    if re.search(r"\boverrides\b", text):
        raise SystemExit("Existing SDK overrides detected; compose withSarGameBuild into the existing overrides before retrying. No config changes were written.")
    closing = text.rfind("\n}))")
    if closing == -1:
        raise SystemExit("Cannot find createMicroappTaroConfig() closing in config/index.ts")
    text = (
        text[:closing]
        + "\n  overrides: config => withSarGameBuild(config),"
        + text[closing:]
    )
else:
    text, n1 = re.subn(
        r"return merge\(\{\}, baseConfig, devConfig\);",
        "return withSarGameBuild(merge({}, baseConfig, devConfig));",
        text,
    )
    text, n2 = re.subn(
        r"return merge\(\{\}, baseConfig, prodConfig\);",
        "return withSarGameBuild(merge({}, baseConfig, prodConfig));",
        text,
    )
    if n1 == 0 and n2 == 0:
        raise SystemExit("Cannot find SDK overrides or merge() return statements in config/index.ts")

open(path, "w", encoding="utf-8").write(text)
print(f"  OK: patched {path}")
PY

# Patch navigation before replacing the page; unsupported configs remain untouched.
python3 - "$PAGE_CONFIG_FILE" <<'PY'
import re
import sys
from pathlib import Path

path = Path(sys.argv[1])
text = path.read_text() if path.exists() else "export default definePageConfig({})\n"
match = re.search(r"export\s+default\s+definePageConfig\(\s*(\{[\s\S]*\})\s*\)\s*;?\s*$", text)
if not match:
    raise SystemExit(f"Unsupported page config: {path}; set navigationStyle: 'custom' manually and retry.")
config = match.group(1)
# The explicit final property overrides any navigationStyle in the original config.
suffix = "\n  navigationStyle: 'custom',\n}"
if not config.endswith(suffix):
    replacement = "{\n  ...(" + config + ")," + suffix
    text = text[:match.start(1)] + replacement + text[match.end(1):]
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)
print(f"  OK: custom navigation configured in {path}")
PY

# Existing game pages still need the navigation check above on every run.
if [[ -f "$PAGE_FILE" ]] && grep -qF "import SarGame from '@/components/sar-game'" "$PAGE_FILE"; then
  echo "Preserved existing SAR landing page: $PAGE_FILE"
  exit 0
fi
if [[ -f "$PAGE_FILE" && ! -e "${PAGE_FILE}.pre-sar" ]]; then
  cp -p "$PAGE_FILE" "${PAGE_FILE}.pre-sar"
fi

# ─── Step 2: replace pages/index/index.tsx ────────────────────────────────────

echo ">>> [2/2] Replacing card-app/src/pages/index/index.tsx ..."

mkdir -p "$(dirname "$PAGE_FILE")"

cat > "$PAGE_FILE" <<'TSX'
import { useMemo } from 'react'
import Taro from '@tarojs/taro'
import { View } from '@tarojs/components'
import SarGame from '@/components/sar-game'

export default function Index() {
  const gameSize = useMemo(() => {
    const info = Taro.getSystemInfoSync()
    return {
      width: info.windowWidth,
      height: info.windowHeight,
    }
  }, [])

  return (
    <View className="h-screen w-screen overflow-hidden bg-[#070A18]">
      <SarGame
        width={gameSize.width}
        height={gameSize.height}
        onGameReady={engine => console.log('[SAR] game ready', engine)}
        onGameInitError={error => console.error('[SAR] game init error', error)}
      />
    </View>
  )
}
TSX

echo "  OK: wrote $PAGE_FILE"

# ─── Done ─────────────────────────────────────────────────────────────────────

echo ""
echo "=== replace_index.sh complete ==="
echo "  config:  withSarGameBuild injected"
echo "  page:    Canvas 首帧即渲染，waitPaintFrame 保证 init 时 Canvas 已 ready"
echo "  Next:    cd ${CARD_APP_DIR} && pnpm dev"
