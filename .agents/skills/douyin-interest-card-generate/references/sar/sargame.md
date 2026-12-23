# 兴趣卡 SAR 游戏（sar_game）

仅在本轮 query 明确要求用 SAR 引擎或 SAR 制作或修改游戏时执行下文。否则返回 [普通兴趣卡流程](../../SKILL.md#场景路由)，已有游戏工程也不自动触发 SAR。

2D 游戏加载 `sar-2d-game`，3D 游戏加载 `sar-3d-game`。新项目先准备宿主与 Feed，再联合初始化、制作游戏、联合构建。已有项目按下表进入本轮要修改的一端。

| 入口 | 源码 | 宿主组件 |
| --- | --- | --- |
| [完整游戏落地页](docs/fullapp/integration.md) | `sar_game/src/fullapp/` | `card-app/src/components/sar-game/` |
| [卡内试玩](docs/card/integration.md) | `sar_game/src/card/` | `card-app/opencard/src/components/sar-game/` |

默认首轮交付两端可玩产物，除非用户明确只要组件。游戏方案记入 `prototype.md`，正式素材、玩法和结果流程按游戏 Skill 完成。

两端独立实现玩法、View 与状态，按需共享素材与底层规则。SAR 卡内试玩支持点击（tap）和长按，接线与取消规则见[长按与按住操作](docs/card/integration.md#长按与按住操作)；不由此放开卡内拖拽、滑动或多指手势。落地页按其原生输入能力实现玩法。BGM 和音效由两端分别通过游戏音频系统播放。

卡内试玩默认在 hide 后保留对局，show 后继续隐藏前正在运行的游戏，只有玩家主动重开才初始化新局。新建卡端及修改生命周期、输入、加载页时，先读[隐藏、恢复与进度保留](docs/card/lifecycle.md)，区分保留原画布的恢复与宿主回收后的重建。

## 准备宿主和 Feed

新建主应用按主 Prompt 的 renderer 策略选择兴趣卡生成包，基础初始化时传入主应用核对参数。SAR 完整游戏沿用落地页的 renderer，卡内试玩沿用 OpenCard。

先按兴趣卡流程准备 `card-app/` 与 `opencard/`，保留身份、服务域、Feed 与 projectKey；游戏工程固定为同级的 `sar_game/`，不初始化 `microapp/`。已有项目增量接入，不覆盖业务。

接入前按 [Feed 外壳](../opencard/feed-card-shell.md) 的 SAR 规则生成并校验 `card-app/feed/feed-card.json`；基础初始化不生成该文件，已有合法配置直接复用。缺项按安装脚本提示补齐后重试，不重初始化已有工程。

## 初始化

`SKILL_DIR` 指向兴趣卡 Skill 根目录，`SAR_SKILL_DIR` 指向本次加载的 2D 或 3D 游戏 Skill 根目录。2D 项目按玩法选择模板，例如：

```bash
bash "${SKILL_DIR}/init.sh" /workspace/project \
  --with sar --sar-skill-dir "${SAR_SKILL_DIR}" --dimension 2d --gameplay generic
```

仅明确的塔防、幸存者割草、滚动卷轴玩法分别选 `tower-defense`、`survivor`、`scroll`。其余 2D 玩法统一选 `generic`；玩法不明先澄清。

3D 使用 `sar-3d-game` 通用 3D 工程：

```bash
bash "${SKILL_DIR}/init.sh" /workspace/project \
  --with sar --sar-skill-dir "${SAR_SKILL_DIR}" --dimension 3d
```

初始化会复用已有的 `sar_game/`。成功后，落地页已挂载并构建当前 fullapp，card 已导出到 `sar_game/dist/card-component/`。完成玩法后执行联合构建，将试玩组件同步到 OpenCard。

## 制作与构建

修改游戏 TS 后在 `sar_game/` 执行 `npx tsc --noEmit`，再运行：

```bash
bash "${SKILL_DIR}/references/sar/scripts/build-sar-game.sh" /workspace/project
# 仅改一端时追加 --view fullapp 或 --view card
```

首次构建或共享资源变化用默认 all。先分别导出并同步 fullapp 和 card 组件，再构建整个宿主。单端迭代时，fullapp 只构建落地页 H5 和 TT，card 只构建 OpenCard。
修改游戏源码或宿主组件后重新导出。失败时停止同步/交付失败产物，不停止源码修复；确有外部阻塞则报告缺口和未验证项。

## 交付与打包

SAR 游戏完成代码校验、对应端联合构建、产物同步与本轮适用的[音频验收](#音频验收)后交付。通用截图流程可省略。新接入 SAR 卡内试玩画布或改动其布局时，执行下节的尺寸验收。涉及普通宿主 UI、接口或服务域时仍读其公共 reference，纯游戏迭代不重复加载整套文档。

保留 Feed `PageIndex` 与真实游戏页衔接；修改 AppID/PageIndex 时按 [Feed 外壳](../opencard/feed-card-shell.md) 重新生成 PageURL。用户要求打包时，在联合构建成功后执行 `bash /workspace/project/card-app/scripts/pack.sh`，沿用 `PACK_PROJECT_DIR=card-app`；打包消费已同步组件，不重新编译游戏。

## 卡内画布尺寸排查与验收

1. 从实际预览确认承载画布的页面。Feed 标题和底部「不感兴趣」及主按钮之间的游戏区域是卡内试玩，入口在 `opencard/src/`；主按钮指向的独立页面由 Feed `PageIndex` 决定。
2. 在卡内依次记录承载区、挂载层、主 Canvas 的位置和宽高，再核对游戏视口是否覆盖 Canvas。承载区较高、Canvas 高度停在固定值时，沿节点找到限制尺寸的那一层，按[挂载层占用 Body 余高](docs/card/integration.md#挂载层占用-body-余高)修正。Canvas 已占满承载区但画面未铺满时，再查游戏设计坐标、相机、离屏纹理与 WebGL viewport。显示尺寸和触点使用逻辑像素，DPR 用于渲染缓冲区。
3. 覆盖标准 `343 × 436` 与紧凑 `343 × 300` 槽，核对首帧和可玩态的画面覆盖、边缘控件命中，以及返回后恢复。浏览器能捕获游戏画面时，对照截图和节点尺寸；无法捕获 WebGL 时，保留可测的布局、操作证据，并在可用的目标宿主目检。缺少画面或命中证据时写明未验证的环境和项目。

## 两端的数据与状态

本局位置、伤害、计时和得分由游戏循环计算；用户、排行榜、奖励或云存档继续遵守 CardData/Network/服务域规范。默认复用现有落地页入口；需要状态交接时另读 [state-sync.md](../opencard/state-sync.md)，不经宿主转运敏感状态。

## 中间产物目录

宿主为本次游戏选择并创建位于 `sar_game/` 和 `card-app/` 之外的绝对目录，通过 `ASSET_WORK_DIR` 提供给素材命令。图片、音频、模型的原始文件、参考图、批量计划、裁剪结果和恢复记录均放在该目录，后续迭代复用同一位置。正式资源上传后，按游戏 Skill 的协议将 URL 和元数据接入工程。

临时诊断脚本、调试日志和报告仍放在工作区的 `tmp/`。

初始化及后续联合构建会在 `sar_game/` 的父目录（默认 `/workspace/project`）创建或补齐 `.gitignore`，保留已有规则。新增的 `/asset-work/` 和 `/tmp/` 仅匹配与 `sar_game/` 同级的目录。

## 背景音乐与其他音频资源

续改已有游戏时，先从素材清单和现有播放配置定位游戏选定的 BGM。若生成的游戏 BGM 地址只存在于 Feed 配置，在联合构建清空该字段前，将完整 URL 登记为游戏音频资源。首次初始化使用的临时曲库地址按 Feed 外壳规则处理。

- **卡内试玩**：检查卡端入口实际传给音频管理器的资源列表。将 BGM 和试玩音效的资源 ID 一起纳入选择范围，初始化本端音频系统和音源。使用游戏模板的 `SoundManager` 时，在初始化完成且允许播放后调用 `playLoop(bgmId)`，玩法事件调用 `playOnce(effectId)`。
- **完整游戏落地页**：检查资源筛选后的结果，确保本端音频管理器同时收到 BGM 和操作音效。在游戏开始或首个有效手势时启动本端循环音轨。两端可引用同一个 BGM ID，分别持有播放实例。

- SAR 2D / 3D 的卡内试玩和完整游戏落地页各自接入循环 BGM，以及该端实际玩法需要的单次音效。按游戏 Skill 生产或复用素材，将上传后的 HTTPS URL 写入游戏素材清单并保留查询参数。两端可复用同一份素材，各自初始化并管理本端音源。
- 在 `prototype.md` 记录每端实际使用的音频资源和触发事件。在本端游戏入口接入音频，并在真实玩法事件发生时播放对应音效，例如落块、消行、命中或结算。已有工程和游戏模板也要核对入口和事件绑定。素材生成、上传或入库只代表资源已准备。
- 进入可见游戏时启动一条循环 BGM。宿主要求用户手势时，从实际的开始或首次操作触发播放。页面隐藏、退出或切到另一端时停止当前端出声，返回后按当前游戏状态恢复 BGM。单次音效由本局玩法事件触发，隐藏或重玩时结束仍在播放的单次音效。退出或重建引擎时释放旧音源。音频加载或播放失败时保留玩法和画面，并记录缺失或失败项。
- 在 `sar_game/src/card/` 和 `sar_game/src/fullapp/` 通过 SAR 引擎接入音频，宿主继续挂载各自的游戏组件。具体实现见[卡内试玩音频](docs/card/integration.md#音频播放)和[完整游戏音频](docs/fullapp/integration.md#音频播放)。SAR 联合构建会清空 Feed 的 `BgMusicUrl` 并关闭 Feed 自动播放，避免与游戏 BGM 叠播。

## 音频验收

首轮交付或修改共享音频时检查两端。单端改动检查受影响的一端，涉及跳转、隐藏或恢复时检查两端切换。

1. 从本次覆盖的每端实际入口启动游戏，确认对应 BGM 开始循环。各端以 `prototype.md` 中的音效清单为准，操作实际玩法，确认每个需要声音的事件都播放对应素材。
2. 覆盖适用的重玩、隐藏后返回、退出后重进。确认旧音效已结束，本局操作仍能触发音效，卸载或重建后旧音源已释放。从卡片进入落地页再返回时，确认只有当前可见的一端播放 BGM。
3. 逐端记录入口、动作、音频资源和播放结果。在可听的目标宿主核对播放和音量。通过事件或日志验证时，注明观测到的是播放请求、宿主开始播放事件还是播放错误，并记录未验证的实际出声。验收结论以实际入口观察到的结果为依据。
