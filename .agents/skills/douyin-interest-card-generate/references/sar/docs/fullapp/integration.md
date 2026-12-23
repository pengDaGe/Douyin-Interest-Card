# SAR 完整游戏落地页

完整游戏入口为 `sar_game/src/fullapp/main.ts`，落地页宿主为 `card-app/src/pages/index/index.tsx`。

## 页面接入

1. [首页接入脚本](../../scripts/fullapp/replace_index.sh) 将 `withSarGameBuild` 接入 Taro 配置，补齐首页自定义导航。Lynx 页保留 `renderType: 'lynx'`。SAR 导出的游戏 Canvas 无需开启 `enableCanvas`。脚本只自动替换模板首页，保留的业务首页需手动接入组件。每次同步仅适配完整游戏的 Canvas V2，使用 `id` 查询节点和尺寸，禁止给 `clientWidth`、`clientHeight` 赋值。WebView 已有首页首次替换前备份为 `index.tsx.pre-sar`；已经使用模板导入语句的 SAR 首页保留。
2. 首页按窗口宽高挂载 `<SarGame />`。游戏默认设计尺寸为 750 × 1588。制作或修改 2D / 3D 落地页前，先读 [HUD 安全区](hud-safe-area.md)，在首次渲染前完成宿主测量和游戏坐标换算。
3. 核对 Feed 的 `PageIndex` 指向实际承载游戏的页面。修改 AppID 或 PageIndex 时按 [Feed 外壳](../../../opencard/feed-card-shell.md) 更新 PageURL。

### Lynx 游戏页生命周期

已有工程按实际游戏页适配。脚本识别直接导入 `@/components/sar-game` 的页面。通过中间组件接入时，初始化和联合构建均传入 `SAR_GAME_ROUTE=pages/game/index`（替换为实际路由，不带 `src/` 和扩展名）。同一份游戏组件不能同时用于不同 renderer 的页面。

新首页使用 `scripts/sar-landing.tsx`，已有首页在实际游戏页复用以下逻辑。只挂载一个游戏组件，加载期间保留 Canvas。

- 通过 `@/lib/event-bus` 发送 `sar:state-change`。隐藏时发 `{ state: 'pause' }` 暂停引擎和音频，返回时发 `{ state: 'play' }` 恢复对局。后台初始化完成时也要暂停。
- 收到 `onGameReady` 和 `sar:resource-loaded` 后再收起加载页。自定义游戏入口在资源就绪时发送后者，避免重复注册监听。
- 启动和加载资源各限时 30 秒，返回前台后重新计时。失败或超时后卸载组件，点击重试再挂载。组件销毁引擎，页面清理监听和计时器。

## 音频播放

在 `sar_game/src/fullapp/` 复用完整游戏的 SAR 音频适配和音频管理器，加载本端需要的 BGM 与音效资源。可见的游戏开始时启动循环 BGM，并在实际玩法事件中触发单次音效。通过已有宿主生命周期在页面隐藏或退出时停止本端出声，返回时按当前游戏状态恢复 BGM，退出或销毁时释放音源。按[音频验收](../../sargame.md#音频验收)从落地页入口验证播放，并核对从卡片切入及返回时的音源交接。

## 构建落地页

只改完整游戏时，按[总入口的类型检查与构建命令](../../sargame.md#制作与构建)选择 `--view fullapp`。

[落地页构建脚本](../../scripts/fullapp/build.sh) 执行 `npm run build:fullapp:taro`，从 `sar_game/dist/taro-component/src/` 同步到 `card-app/src/components/sar-game/`，调整引擎资源路径并生成 WASM 清单。[联合构建入口](../../scripts/build-sar-game.sh) 负责后续宿主构建。单选 fullapp 时构建落地页 H5 和 TT，默认 all 时等试玩组件也同步完成再构建整个宿主。后续修改完整游戏时编辑 fullapp 源码，同步会替换宿主组件目录。
