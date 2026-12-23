# 存量兴趣卡升级为个人页作品

仅在用户明确要求将已有兴趣卡升级为个人页作品（如“升级为个人页作品”）时执行本流程。仅讨论方案、普通功能续改、读取新版 Skill 或更新 SDK，均不自动升级。即使旧对话已读取过相关 Skill，本轮仍需重新读取本文件和 `post-card-differences.md`，不能沿用旧版允许项。

## 先读取规范并确认工程

1. 从当前 Skill 的真实绝对路径确定 `SKILL_DIR`，先读取 `${SKILL_DIR}/references/common/post-card-differences.md`，再读取 `${SKILL_DIR}/references/common/legacy-project-compatibility.md`。

2. 迁移前先运行只读预检。

   ```bash
   node "${SKILL_DIR}/scripts/inspect-post-upgrade.mjs" --project /workspace/project/card-app
   ```
   该脚本会快速检查当前项目需要升级的项，并在涉及依赖、配置或启动脚本迁移时提示对应的重启服务步骤。

3. 检查现有 `package.json`、小程序与 OpenCard 源码、构建及 ESLint 配置、网络层和卡片服务端接口。已有这些文件即为续改，禁止执行 `init.sh` 覆盖工程。
4. 读取现有 `config/card-routing.json`，记录 `cardType` 原值及字段是否存在。缺少文件或 `cardType` 时，形态按 `interest` 兼容；服务域仍须由实际接口和工程证据确认，不能因配置缺失默认 `open`。已有 `isCardTypeUpdating: true` 时按未完成的升级继续检查，不重新初始化；已有 `post` 且无升级中标记时继续检查个人页作品兼容性，不重复迁移。
5. 记录用户已有改动和本次拟调整的文件。必要文档无法读取、依赖来源不完整或服务域不明时，停止依赖该信息的改动并说明缺失项。

## 开始适配前标记升级中

完成上述检查后，先在工程根目录的 `config/card-routing.json` 顶层写入布尔值 `"isCardTypeUpdating": true`，再开始依赖、构建配置和业务代码适配。已有配置只增加或更新该字段，保留 `version`、`cardData`、路由及其他扩展字段；缺少配置的旧工程，先根据已确认的接口和服务域补建合法配置并写入该标记，再开始适配，不从模板猜测服务域。

适配期间保留原有 `cardType`；原先没有该字段时继续保持缺省，不提前写入 `"cardType": "post"`。`isCardTypeUpdating` 仅表示升级进度，不替代 `cardType` 决定 lint 或构建形态。适配中断或尚未完成时保留 `true`，继续升级时复用已有配置和改动。

## 旧工程缺少配置和工具链

- 先按 `fullstack.md`「依赖更新」读取当前交付 Skill 的模板代码和完整依赖声明，在根工程接入 `@open-dy/vibecoding-sdk-taro`，在 OpenCard 接入 `@open-dy/vibecoding-sdk-opencard`，在实际调用处接入 `@open-dy/vibecoding-cli`。保留模板的版本范围、精确 beta、npm alias 或 `file:` 来源，补齐配套归档和安装配置；不自行查询或安装最新版本，锁文件由包管理器更新。
- 按历史兼容文档局部合并两端的构建配置、网络入口和 ESLint 配置，接通 dev、build、lint、verify、pack 所需入口。保留原有业务及自定义构建动作，不能只增加包名而继续执行旧脚本。
- 核对 `@open-dy/vibecoding-sdk-taro` 与 `@open-dy/vibecoding-sdk-opencard` 的 ESLint 入口导出 `CARD_TYPE_RULES_VERSION`，当前值为 `1`；可从 `@open-dy/vibecoding-cli/config/card-profile` 导入配置。缺少任一能力时先按模板补齐配套依赖；模板所配版本仍不支持时报告具体缺口，不另找更新版本继续，避免旧依赖忽略个人页作品规则。
- 基于已标记升级中的路由配置接通实际接口，保留原业务语义。完成适配后按下文统一写入最终形态；仅形态升级不主动迁移服务域，不因模板包含封闭域服务就新建该服务。

## 较新工程仅缺少形态字段

- 核对 `@open-dy/vibecoding-sdk-taro`、`@open-dy/vibecoding-sdk-opencard`、`@open-dy/vibecoding-cli` 及实际 ESLint 配置均已接入上述形态能力。支持时沿用当前依赖；尚不支持时只补齐必要包及入口。
- 沿用已写入 `"isCardTypeUpdating": true` 的现有配置，完成必要适配后按下文统一写入最终形态。不执行初始化或重新安装整份模板。
- 已调用 `@open-dy/vibecoding-sdk-taro` / `@open-dy/vibecoding-sdk-opencard` 配置工厂的 `eslint.config.mjs` 保持原样。`@open-dy/vibecoding-cli` 读取宿主配置后通过子进程环境传递形态，这两个包内部选择规则；直接运行 ESLint 时，这两个包根据待检查文件定位工程并读取同一配置。只有尚未接入这两个包的旧配置才需要局部合并入口。

## 依赖或配置迁移后立即重启开发服务（必做）

只要本轮改动了根工程或 `opencard/` 的工具链依赖（`@open-dy/vibecoding-cli`、`@open-dy/vibecoding-sdk-taro`、`@open-dy/vibecoding-sdk-opencard`、`@open-dy/opencard-taro`）、构建或 ESLint 配置（`config/*`、`turbo.json`、`eslint.config.*`、`tsconfig.json` 等）、`package.json` 的 `scripts` 或 `scripts/dev_run.sh`，在完成这些配置迁移并执行完依赖安装（根工程及涉及改动的 `opencard/`）后，**必须立刻通过容器开发服务接口重启一次开发预览服务**（未改动上述依赖、配置或启动脚本的较新工程无需额外重启）：

```bash
curl -fsS -X POST http://127.0.0.1:7983/dev/run \
  -H 'Content-Type: application/json' \
  -d '{"projectKey":"card-app"}'
```

- **由容器服务统一托管，禁止在终端直接运行 `pnpm dev` / `pnpm run dev`**：该接口由容器常驻服务拉起 `scripts/dev_run.sh` 并同步维护 `/dev/status` 状态与日志，请求会立即返回；触发后**不要 `sleep` 等待或手动轮询端口**，直接继续后续业务改造、切换 `"cardType": "post"`，待全部代码完成后统一执行 `pnpm verify`。
- **严禁单独运行 `opencard` 的 `pnpm run dev:tt`**：根工程开发服务运行期间，**禁止**单独在 `opencard/` 下执行 `pnpm run dev:tt` 或编写脚本刷新 `dist-tt`；并发写入 `opencard/dist-tt` 会导致 `rspuck` 异常退出并使预览端口残留旧内存包。

## 修复与验收

按差异文档移除底部页面切换导航形态（平台 TabBar 与自绘底部导航均需移除），改用顶部标签、内容筛选或入口跳转，并改造 OpenCard 非点击交互，保留可用的页面导航与业务操作。

落地页跳转按钮是本次升级的必改项：OpenCard 中必须存在一个跳转到落地页的按钮，且整个页面只能有一个。原卡片有多个落地页跳转入口时合并为唯一入口，没有任何入口时按差异文档和 `api.md` 的导航规范新增一个，通过 SDK 的 `navigateToMiniProgram` 进入工程真实存在的落地页；按实际跳转行为计数，自绘可点击元素、文字、图标同样计入。验收时逐页面状态核对入口数量，入口缺失或多于一个，均不算升级完成。

切换为作品形态前，先同步 Feed Schema，再检查背景音乐。

1. 将当前 Skill 的 `${SKILL_DIR}/templates/taro/feed/custom-card-schema.json` 完整同步到工程根目录下的 `feed/custom-card-schema.json`，已有就替换，缺失就新增。若工程还存在 `scripts/schemas/custom-card-schema.json`，也同步同一份内容，因为 CLI 会优先读取这个旧位置。模板文件缺失时报告原因，保留升级中状态。
2. 用同步后的 Schema 检查 `feed/feed-card.json`，按 `post-card-differences.md`「作品必须有背景音乐」处理顶层 `BgMusicUrl`。已有合规地址时原样保留。缺失、为空或不合规时按作品内容生成并写入，再用新版 Schema 校验 Feed。即使本轮不改卡片 UI，也要在切换为 `post` 前通过 Feed 校验。

完成适配后，在同一次配置保存中将 `config/card-routing.json` 顶层的 `cardType` 设为 `"post"`，同时删除 `isCardTypeUpdating` 字段，保留其他配置。必须删除该字段，不以写成 `false` 或 `null` 代替。

随后以 `post` 形态执行小程序及 OpenCard 全量 lint、类型检查、构建和必要业务验收。形态及规则缓存由 `@open-dy/vibecoding-cli` 管理，不删除字段或关闭规则来通过检查。最终校验失败或无法完成时，恢复 `"isCardTypeUpdating": true` 及开始适配前的 `cardType`（原先缺省则删除该字段），保留已完成的代码适配及其他配置改动，并报告升级尚未完成；不能改按兴趣卡规则校验后宣称升级完成。

确认已完成上文开发服务重启后，核对开发产物 `opencard/dist-tt/app.json`、正式产物 `opencard/dist/app.json` 都满足 `meta.cardType === "post"`。仅 lint 通过不能证明编译器已经支持该字段；产物缺少字段时先通过 `curl -fsS 'http://127.0.0.1:7983/dev/status?projectKey=card-app'` 确认开发服务已重启就绪（未运行或仍为旧进程时再次按上文调用 `/dev/run` 重启，不要在终端直接执行 `pnpm dev` / `pnpm run dev`），并检查依赖和实际构建入口，不要单独执行 `opencard` 的 `pnpm run dev:tt` 或手工修改产物。后续通过 `@open-dy/vibecoding-cli` 开发预览入口切换形态会自动重启编译。

同一工程继续使用现有产物结构，不引入两种构建目标。包内实现、实际启动入口及网络请求均需验证；静态检查不替代作品宿主中的手势、导航和返回行为验收。仅写入字段不代表升级完成，明确报告已完成、失败和未验证项；用户要求回退时只撤销本轮升级改动，保留用户原有修改。

## 封面与交付

封面制作是本次升级的必执行环节。上述升级校验通过后，必须读取并执行 `interest-card-cover` 封面 Skill，按其规则完成本轮封面制作、看图与保存，再进行最终交付。不得只完成代码校验就结束升级流程。

交付时同时说明代码升级结果和本轮封面状态。封面 Skill 缺失或本轮制作失败时，明确报告“代码升级已完成，封面未就绪”及原因，保留已通过校验的代码升级结果。
