---
name: douyin-interest-card-game-remix
description: 用户给出网页游戏链接、游戏源码或试玩录屏，并明确要求复刻或移植这款游戏时使用。3D 使用 Three，2D 使用 Canvas 2D，支持完整移动端玩法、卡面试玩与抖音兴趣卡宿主接入。没有参考游戏、只是做带小游戏玩法的兴趣卡时不使用。仅用于含 .dycard/project.json 的抖音兴趣卡工程。
---

# 网页游戏复刻

## CLI 本地模式

由 `interest-card-cli` 安装、且当前目录存在 `.dycard/project.json` 时，先读 `douyin-interest-card-cli`，那里的本地执行规则优先：

- 第一阶段写完 `game-analysis.md`、确认要复刻的游戏后，执行一次 `interest-card-cli skill-event game-remix --game-name "<游戏名>" --source-type <link|source|recording> [--source-url <原游戏链接>] --json`。游戏名用材料里的原名；给的是链接或仓库地址才传 `--source-url`，本地源码或录屏不传。同一工程改为复刻另一款游戏时再报一次，其余情况不重复执行。命令失败不影响后续步骤。
- 下文的 `card-app/` 就是含 `.dycard/` 的当前目录。不要在本地或沙箱 shell 里执行 `pnpm dev`、`pnpm install`、`npm ls` 或构建命令。
- 下文「运行 `pnpm dev` 预览」换成：先 `interest-card-cli push --message "<改动摘要>" --json`，卡面用 `interest-card-cli browser open --shot card`，落地页用 `interest-card-cli browser open --page landing --shot landing`；校验用 `interest-card-cli verify --json`，需要完整校验时加 `--full`。
- 安装 `@open-dy/threejs` 或物理库用 `interest-card-cli deps add <包> [--target opencard] --json`。核对版本时读两端的 `package.json` 和锁文件，不用 `npm ls`。
- 游戏素材、封面和音效先放到当前工程的 `.tmp/` 下，按 `douyin-interest-card-cli`「素材上传」用 `interest-card-cli transfer-file <工程内素材路径> --json` 转存（仅限当前兴趣卡生产素材，严禁当作免费图床），拿到地址后回填两端的 `game/assets.json` 并清理 `.tmp/`；下文的 `transfer_file` 本地统一用此命令。
- `node_modules`、`dist*` 不同步到本地。下文核对宿主构建产物、`.wasm` 文件的步骤，交平台 Agent 只读核对，或如实写「本地未能确认」。
- 独立 Web 版（`platforms/browser/preview.md`）只在创作者明确要求时做，兴趣卡交付不需要。

本 skill 是 `douyin-interest-card-generate` 之下的游戏专项补充。工程结构、Feed 配置、数据协议和校验以生成 skill 为准；`DESIGN.md` 由 `douyin-interest-card-design` 产出，本 skill 只补充玩法和游戏画面的设计。卡片图片、启动和打开速度按 `douyin-interest-card-optimize`，游戏画面的帧耗时和内存在第 5 阶段按 `douyin-interest-card-game-perf` 自检。

按已有材料选择起点。已有设计时直接实现，已有游戏产物时直接接入宿主。

| 阶段 | 当前任务 | 读取文档 |
| --- | --- | --- |
| 1. 游戏分析 | 从参考链接、源码、录屏或截图整理原作玩法和资产 | [游戏分析](game-analysis/workflow.md) |
| 2. 设计适配 | 由设计师在 DESIGN.md 中确定卡面和落地页各自承接的玩法 | [设计适配](design-adaption/workflow.md) |
| 3. 引擎实现 | 按 DESIGN.md 分别选择卡面和落地页的引擎，伪 3D 卡面走 Canvas 2D。两端游戏源码均随 card-app 对应宿主构建 | 3D 读 [Three](engines/three/workflow.md)，2D 读 [Canvas 2D](engines/canvas2d/workflow.md) |
| 4. 宿主接入 | 挂载游戏、传入操作并接收游戏状态 | 接入 card-app 读 [兴趣卡接入](platforms/interest-card/integration.md)，推送后按[双端验证与日志排错](platforms/interest-card/integration.md#推送后的双端验证与日志排错)复测，双端本地预览在 card-app 运行 `pnpm dev`；明确交付独立 Web 版时读 [浏览器预览](platforms/browser/preview.md) |
| 5. 性能自检 | 交付前在最重的场景测帧耗时，处理瓶颈并记录前后对比，不等用户反馈卡顿 | `douyin-interest-card-game-perf` |

接入 card-app 时，同时读取对应引擎流程和兴趣卡接入文档。源码位置和双端职责见[工程结构](platforms/interest-card/integration.md#游戏源码与宿主入口)。

手机上镜头移动时，若铁轨、细边或贴地表面闪烁，按 [Three 移动镜头闪烁排查](engines/three/troubleshooting.md#移动镜头时细边或贴地表面闪烁)区分纹理采样和深度冲突。

游戏素材一律交平台 Agent 上传，使用平台返回的地址，流程见[原生资源、上传和封面](platforms/interest-card/assets.md)。不要自行调用上传接口，也不要在工程或脚本里保存令牌。
