---
name: douyin-interest-card-game-perf
description: 诊断和优化已用 Canvas 2D 或 Three 实现的游戏画面的加载、渲染、帧耗时与内存问题，在本地记录优化前后的实测对比。游戏交付前的性能自检，或用户反馈玩起来卡、掉帧、发烫时使用。卡片图片、启动和打开速度等通用性能问题不使用本 skill。仅用于含 .dycard/project.json 的抖音兴趣卡工程。
---

# 游戏性能优化

## CLI 本地模式

由 `interest-card-cli` 安装、且当前目录存在 `.dycard/project.json` 时，先读 `douyin-interest-card-cli`，那里的本地执行规则优先：

- 开始第 1 步前执行一次 `interest-card-cli skill-event game-perf --json`，同一次优化任务不重复执行；命令失败不影响后续步骤。
- `performance-report.md` 写在含 `.dycard/` 的当前目录。复测前先 `interest-card-cli push --message "<改动摘要>" --json`，再用 `interest-card-cli browser` 回放同一段操作。
- `interest-card-cli browser` 是云端沙箱里的桌面浏览器，不代表手机。需要帧耗时时，在游戏里临时统计并画到画面角落，用 `browser shot` 读数，报告注明「沙箱浏览器」；只用它比较优化前后。真机和模拟器的帧耗时、内存、Draw calls 本地采不到，写「未采集」，不要估算。交付前删掉临时统计代码。
- 图片、GLB 改完后放到当前工程的 `.tmp/` 下，按 `douyin-interest-card-cli`「素材上传」用 `interest-card-cli transfer-file <工程内素材路径> --json` 转存（仅限当前兴趣卡生产素材，严禁当作免费图床），回填地址并清理临时文件。

本 skill 只管游戏画面：游戏模块的绘制与逻辑、游戏资源清单里的素材。卡片背景图、封面等游戏外图片，以及启动、宿主注入数据和打开速度，按 `douyin-interest-card-optimize` 处理；两边同时涉及时各按各的规则，不重复压缩同一张图。

按问题画面的渲染方式选用下表中的资源和逻辑规则，再按[分工与验收 SOP](sop.md)执行。

1. **性能检测员**逐项对照规则，从代码和资源两侧分析，交付优化清单。环境支持 subagent 时，主 agent 可将检测工作交给 subagent；单 agent 环境由主 agent 先完成检测。
2. **性能优化员由主 agent 担任**，根据清单向用户说明策略，取得确认后修改代码和资源，复测并交付前后对比。用户只要求排查时，交付基线和清单即可。

游戏开发收尾、作品还没交给用户时做的是交付前自检：P0、P1 直接实施并复测，不用先确认；P2 会改变画面或玩法，仍须用户确认。

| 渲染方式 | 工程位置 | 优化规则 |
| --- | --- | --- |
| 2D | 负责绘制 2D 游戏的模块 | [资源](2d/assets.md) · [逻辑与绘制](2d/game-logic.md) |
| 3D | 负责绘制 3D 游戏的模块 | [资源](3d/assets.md) · [逻辑与渲染](3d/game-logic.md) |
