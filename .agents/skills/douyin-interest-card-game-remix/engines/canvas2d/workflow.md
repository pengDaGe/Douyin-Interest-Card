# Canvas 2D 游戏

Canvas 2D 游戏直接在 `card-app/` 内按兴趣卡的 Canvas 2D 链路开发和构建，无需外挂独立游戏工程或同步游戏产物。按[双端工程结构](../../platforms/interest-card/integration.md#游戏源码与宿主入口)，落地页从 `card-app/src/game/index.js`、卡面从 `card-app/opencard/src/game/index.js` 暴露各自的玩法。若仅卡面采用 2D 伪 3D，在 opencard 实现卡面专用玩法，落地页使用自己的引擎。游戏实例管理暂停、恢复、重开和结算；宿主提供绘图上下文、输入和帧循环，接收状态更新。

需要自行设置画布像素尺寸时，按[兴趣卡像素比约定](../../platforms/interest-card/integration.md#画布像素比)取值；使用已完成像素缩放的模板时直接沿用其坐标变换。

在各自的入口导入同目录的 `assets.json`，传给本端游戏模块。卡面用独立试玩清单直出可操作首帧，后续资源按需加载。

在场景绘制后，恢复画布的逻辑坐标并绘制 HUD，让固定按钮与分数在镜头移动时保持原位。交互控件复用绘制时的布局做命中测试。

将已安装的 `douyin-interest-card-generate` 根目录记为 `GENERATE_SKILL_DIR`（不是本 skill 的目录）。先读 `GENERATE_SKILL_DIR/references/common/canvas-2d.md`，再按交付端接入：

- **卡面**按 `GENERATE_SKILL_DIR/references/opencard/opencard.md` 挂载画布、处理离散点击。命中坐标按 `GENERATE_SKILL_DIR/references/opencard/coordinates.md` 换算。
- **落地页**复用兴趣卡模板的 `src/lib/canvas-game.ts` 处理画布初始化、帧调度和触点换算，按设计接入完整移动端操作。

本地预览在已初始化的 `card-app/` 中运行 `pnpm dev`。默认通过 10086 端口预览落地页，含 OpenCard 时通过 10087 端口预览卡面。仅在明确要求独立 Web 版时，读取[浏览器宿主](../../platforms/browser/preview.md)。
