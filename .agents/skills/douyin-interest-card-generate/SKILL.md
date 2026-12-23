---
name: douyin-interest-card-generate
metadata:
  version: "1.0.0"
description: 当用户要求生成、改造或优化抖音兴趣卡及其落地页、默认直接生成个人页作品、将已有兴趣卡升级为个人页作品，或继续开发个人页作品时使用（Taro + React + NestJS 实现、数据协议、网络收敛、运行校验）；默认走普通兴趣卡流程，仅当用户在本轮 query 中明确要求用 SAR 引擎或 SAR 制作或修改游戏时，才启用 SAR 游戏集成与卡内试玩。界面视觉、布局、样式/CSS 效果以目标工程 DESIGN.md（douyin-interest-card-design 产出）为准，本 skill 不维护视觉规范。由 interest-card-cli 安装到本地工程时，执行约束以 douyin-interest-card-cli 为准。仅用于含 .dycard/project.json 的抖音兴趣卡工程。
---

# Interest Card Generate Skill

## CLI 本地模式

由 `interest-card-cli` 安装、且当前目录存在 `.dycard/project.json` 时，先读 `douyin-interest-card-cli`。那份文件里的本地执行规则优先于下文的沙盒路径和命令：

- `/workspace/project/card-app` 就是含 `.dycard/` 的当前目录。
- 不要在本机或沙箱 shell 里执行 `init.sh`、`pnpm install`、`pnpm dev`、`pnpm lint`、`pnpm verify`、`pnpm check-runtime-errors`。
- 下文所有 `pnpm verify` 都换成：先 `interest-card-cli push --message "<改动摘要>" --json`，再 `interest-card-cli verify --json`（静态阶段）；要求完整校验或预览仍异常时用 `interest-card-cli verify --full --json`。
- 下文的浏览器验收、截图、点击和页面状态读取都用 `douyin-interest-card-browser`（命令 `interest-card-cli browser <动词>`，截图自动下载到本地）。整张卡 `browser open --shot card`，只要卡面 `browser shot --area face`，落地页 `browser open --page landing --shot landing`（整页长图 `browser shot --full`）；只要一张图时用 `browser snap`（如 `browser snap --click text:开始 --wait stable --name after`），它会自己打开和关闭浏览器。
- 下文的 `pnpm add` / `pnpm --dir opencard add` 换成 `interest-card-cli deps add <包> [--target opencard|server] --json`；重启开发服务换成 `interest-card-cli dev restart --json`。
- 服务端与非服务端、开放域与封闭域切换前，按 `references/common/server-artifacts.md` 核对当前已交付模板、工程 CLI 依赖及实际启动/校验/打包入口。受保护的模板脚本需更新时，用 `interest-card-cli reply` 交平台 Agent 修复后再 `pull`，不得本地修改后强行 `push`。平台 Skill 发布或重新对话不会更新本机内置 Skill 与浏览器 runtime；它们随用户 CLI 升级和 Skill 刷新交付。
- 下文读取 `/workspace/tmp/microapp-logs/dev.log` 或 `[error]` 行的步骤，换成 `interest-card-cli logs --errors --json`（完整日志去掉 `--errors`）。
- 下文执行 `interest-card-cover` 封面 Skill 的步骤本地做不了（它依赖沙箱里的截图服务和平台生图工具），按 `douyin-interest-card-cli`「个人页作品」里的「封面」交给平台 Agent。
- 下文核对 `opencard/dist-tt/app.json`、`opencard/dist/app.json` 的步骤：产物不同步到本地，也按同一节交平台 Agent 只读核对。
- 平台部署预期 `INTEREST_CARD_DEPLOY_MODE` 只注入沙箱，本机执行下文的 `printf` 必然读到空值。空值在本地不代表旧工程，不要据此按 `vefaas` 实现业务服务端。只用本地计算、随包数据或前端云数据库的需求，直接按实际实现写 `server_deploy_mode: none`，任一平台预期都允许。需要模型生成、服务端 OpenAPI、MySQL 等业务服务端时，写码前先用 `interest-card-cli reply` 请平台 Agent 只读执行同一条 `printf` 并原样返回结果、不要改文件；返回 `none` 按下文说明当前不支持，返回 `vefaas` 或空值才继续。最终仍以沙箱里 `interest-card-cli verify` 的部署方式校验为准。

**运行环境先确认**：涉及环境分流、数据库资源选择、预览或部署问题时，先读 [运行环境与识别](references/common/runtime-environments.md)，统一区分沙盒、抖音云非线上、抖音云线上，并按其中的边界识别审核环境；不要仅用 `APP_ENV` 或当前 Agent 沙盒环境推断发布后环境。

**客户端云数据库实现与验收**：写 SDK 代码前，按上述 reference「客户端环境选择实现」落实入口判断，再按 [云数据库规范](references/common/cloud-database.md#客户端登录与错误状态) 实现分端登录与错误状态。卡面与落地页分别核对实际请求的 envID；`verify`、页面打开或错误态用例通过不代表真实数据库业务通过，按该文档「客户端业务验收」记录结果。

**SAR 触发条件（新建和续改）**：只有用户在本轮 query 中明确要求用 `SAR 引擎` 或 `SAR` 制作或修改游戏时，才进入 SAR 流程。引擎名不区分大小写，例如“用 Sar引擎做个塔防游戏”“用 sar 做一个 3D 跑酷游戏”。仅询问、引用或否定使用 SAR 都不触发。

其余需求走普通兴趣卡流程，不加载 `sar-2d-game` 或 `sar-3d-game`，不执行 SAR 初始化或联合构建，也不适用 SAR 专属豁免。不能根据玩法、2D/3D、卡内试玩、历史对话或已有 `sar_game/` 工程推断用户指定了 SAR。例如“做一个塔防游戏”“加个卡内试玩”“做个消除游戏，不要用 SAR”均按普通兴趣卡实现，按需读取下表的 Canvas 2D 或 3D 规范。

**无服务端模式与前端云数据库**：`none` 允许 `createCloud` 初始化客户端对象，不等于创建云环境或申请业务 ServiceID。小程序落地页已有官方 `tt.login` → `tt.createCloud({ envID })` → `await cloud.database()` 直连方案；涉及云数据库选型时先读 `${SKILL_DIR}/references/common/cloud-database.md`「小程序客户端数据库入口」与「前端直连与服务端必要性」，不能仅因本地类型或索引缺方法就判定不支持。OpenCard 使用当前卡片实例的 `taro.createCloud(...)`，其数据库方法及 H5 支持分别核实，不套用小程序结论。

**先实际读取部署预期**：新建或修改业务时，先执行 `printf 'INTEREST_CARD_DEPLOY_MODE=%s\n' "${INTEREST_CARD_DEPLOY_MODE-}"`，再进入下面的服务端判断。不能只读取 `APP_ID`、`DATABASE_TYPE` 或 ServiceID 后推断模式，也不能未执行读取就当作缺失；只有实际读取为空才按旧工程 `vefaas` 兼容。`none` 与明确要求真实 AI、MySQL 等服务端职责冲突时，先说明当前不支持并结束该需求，不初始化工程、开库、探测模型权限或生成替代业务。

**平台部署预期与工程实际实现**：业务生产前读取 `INTEREST_CARD_DEPLOY_MODE`（缺失按 `vefaas`），按 `references/common/server-requirements.md` 判断。`none` 允许纯前端、随包数据及合规的前端云数据库调用；需要模型生成、服务端 OpenAPI、MySQL、外网代理、定时任务或可信计算时说明当前不支持，不生成业务服务端或申请 ServiceID。已有工程先完成实际代码迁移，保留 UI、身份与数据；不能只翻 Empty 标记。`card-routing.json.server_deploy_mode` 声明工程实际实现，发布前 verify 检查，平台允许 `vefaas` 的工程也可实际采用 `none`。仅支持 `none` / `vefaas`，其他模式报配置或版本异常，不生成替代实现。

**能力限制先于专项实现与验收**：按 [硬约束与阻断](references/common/server-requirements.md#兴趣卡硬约束与阻断) 处理云数据库、排行榜及存量后端的冲突。`none` 下无法完整迁移时只保留现场并报告阻断，不继续实现受限后端；verify 或 Compress 成功不表示完整业务可交付。

**无服务端响应协议**：按 `references/common/server-artifacts.md` 与 `references/common/card-data-model.md` 对齐网关 / FaaS 的 `{"success":true,"data":"{\"__noServer\":true}"}`。严格识别 `data` 解析后顶层 `__noServer === true`，保留有效 `stateData` 优先级，停止业务接口兜底；可用随包内容继续渲染，否则展示 Empty。旧 `{}` 沿用原兜底，续改旧卡需局部同步解析器、数据源及页面状态。

**服务端切换**：已有工程按 `server-artifacts.md` 由 Agent 局部同步解析器、数据源、业务模块、必要工程入口和实际 CLI 依赖，再声明配置、重启并验收；不要求重新安装。保留两域默认 `/api/dy_card/data` 接口及模块，Empty 按实际业务依赖判断。完成 [模板与实际版本核对](references/common/server-artifacts.md#切换前核对模板与实际执行版本)，保留 UI、身份及仍需的业务；CLI 本地受保护脚本交平台修复后拉取。

**预检、发布与排障**：用户要求预检、发布/重新发布、提交审核或排查已有问题时，先加载 `microapp-debug-pipeline` Skill，按其实际绝对路径读取并分流；缺失时停止依赖该 Skill 的操作并报告阻塞。发布预检由 CLI `precheck` 运行完整项目 `pnpm verify` 并完成 Agent 检查，普通开发校验不自动获得发布标记，也不把项目 `scripts.verify` 改成 `precheck`。


**仅基础信息任务优先**：用户只要求补齐或修改名称、图标、简介、搜索别名、搜索标签（包括附截图说“补齐这些信息”）时，直接读取 `${SKILL_DIR}/references/microapp/microapp.md`「基础信息」，执行读取、非空字段保存和回读确认。本分支优先于后续生产路由、工程准备、校验与交付检查，只执行本轮资料相关检查；不重做玩法规划、不初始化工程、不改业务代码，不额外配置隐私或类目，也不为此生成代码提交。同时有业务修改需求时，继续原任务并在交付前完成资料处理。仅生成图标或在回复中列出资料，不算已保存。

**持续渲染补充约束**：仅在目标允许 Canvas 时执行。涉及渲染生命周期或后台绘制时，写代码前读取 `${SKILL_DIR}/references/common/canvas-2d.md` 第 4 节及其“Timer 渲染与异步恢复约束”，按资源清单修复并执行调度器、页面两层行为验收，适用项通过后交付。
交付渲染生命周期改动前，重新读取上述补充末尾的“导出前最后一轮检查”，执行各适用行为断言并修复失败项。
匹配 `createCardRenderScheduler` 或 V553 指尖谜题源码时，按 Canvas 第 4 节执行随包行为验收脚本；根据实际失败修复并复跑后交付。

**主应用页面生成**：本包执行上游主 Prompt 已绑定的页面生成入口。新工程遵守服务端生成策略；已有工程沿用实际 renderer，灰度配置变化不触发迁移。纯文案续改沿用原豁免。仅 Widget 或独立 H5 沿用各自流程。SAR 游戏制作遵循游戏 Skill，落地页按主应用策略选包，业务是否需要服务端不影响选型。

**判定先于一般需求澄清**：先用已有信息匹配 OpenAPI、判定服务域和工程状态；已有工程需要取消冲突能力或关闭账号数据能力时，先发起确认，再问玩法、页面或交互细节；无冲突首次开启直接实施。只有缺失信息会改变数据主体、API 匹配或服务域时，才先问一个最小必要问题；证据不足时保持工程现状，不默认开放域。

**封闭域读库入口**：统一按 `${SKILL_DIR}/references/common/closed-domain-readonly-db.md` 的存储分流执行。本 Skill 下文 `queryClosedDomainReadOnly()` 仅适用于 MySQL；云数据库使用该规则引用的封闭域 SDK 入口，保持只读。

**实现前 API 判定**：初始化或写业务代码前先加载 `douyin-interest-card-capability/SKILL.md`，按其流程阅读能力索引和选中的 OpenAPI 详情，再按数据主体、用途和返回字段匹配 API。将匹配事实交给 `server-requirements.md` 统一判断必要性，仍需服务时再进入 `${SKILL_DIR}/references/common/private-data-intent-routing.md` 确认服务域与 action；无需业务服务时不进入默认开放域初始化。不要求用户点名 API/封闭域，不用固定名单或关键词，命中封闭域用途按路由实施，不另行请求封闭域 OpenAPI 使用确认。能力 Skill、索引或命中详情缺失/为空就停止，不以 `card-routing.json`、`.env`、历史记忆、默认开放域或已迁除的本地 OpenAPI 文件替代，无匹配也记录。年龄、性别等字段名本身不决定来源或服务域；结合用户说明、业务场景及工程数据流区分平台用户上下文、表单输入和已有业务数据。来源不明且影响 API / 服务域时先做最小澄清，不默认平台取数，也不擅自改成手填。同一新项目若已匹配封闭域高敏 API，又明确要求初始化商品目录等非卡片业务库，按该 API 判定封闭域并执行 `initialize_closed`，商品目录在开放域初始化和写库、封闭域卡仅用 `queryClosedDomainReadOnly()` 读取最小结果，不能把用户属性改成普通参数或因商品库写入把卡片判为开放域；只有多个主体或口径的差异会改变 API / 服务域判定时，才先用业务语言澄清并保持现状。首次写文件前完成：`数据主体与用途 → API 匹配或无匹配 → 服务端必要性 → 授权/服务域 → 工程状态 → action`。已加载且内容仍可用时复用，缺失或有更新时补读。

**封闭域 OpenAPI 使用**：封闭域 OpenAPI 不再增加 Agent 侧使用确认：首次接入和后续新增能力均不调用 `ask_user_question` 询问是否允许使用，不等待或生成项目级 `accepted` 结果；按当前 OpenAPI 原子详情 的服务域与接口要求直接实现。OAuth、平台权限与运行时鉴权仍按接口文档执行。

**SDK 文档**：普通小程序和兴趣卡落地页查 `${SKILL_DIR}/sdk-docs/taro/llms.txt`，OpenCard 查 `${SKILL_DIR}/sdk-docs/opencard/llms.txt`；按 `${SKILL_DIR}/references/common/fullstack.md`「SDK 文档查阅」先核对当前工程依赖与 `sdk-docs/versions.json`，再沿索引只读本轮所需 API。文档随 Skill 构建刷新并交付；SDK 升级或版本不一致时重新核对实际包的公开导出与类型，避免沿用旧契约。信息足够就实现，类型和源码仅用于补缺或排错。

**依赖升级依据**：`@open-dy/vibecoding-cli`、`@open-dy/vibecoding-sdk-taro`、`@open-dy/vibecoding-sdk-opencard` 及 `@open-dy/opencard-taro` 按当前 Skill 的 `${SKILL_DIR}/templates/taro/`、`${SKILL_DIR}/templates/fragments/opencard/` 代码实现和完整依赖声明升级。先读取模板再比较现有工程，按 `${SKILL_DIR}/references/common/fullstack.md`「依赖更新」局部合并所需变化；除用户明确指定其他版本目标外，不查询远端最新版本，不使用 `@latest` 或 `update --latest`，不以安装最新版代替模板接入。

**已有工程续改优先**：任何初始化或补装之前先判断目标工程是否已有项目文件。已有工程先读 `${SKILL_DIR}/references/common/legacy-project-compatibility.md`，只为本轮明确需要的升级或新能力做最小改动；缺少 `card-routing.json`、SDK 或 OpenCard 不能触发初始化，也不能据此推断服务域。原工程没有封闭域能力而本轮需要时，按该 reference 完成服务、路由、启动和打包接入后再实现高敏调用；不能只在原 `server/` 加接口。

**业务生产前置判断**：入口分流后，新建、业务续改或优化写码，在初始化、开库及首次业务写入前读取 `${SKILL_DIR}/references/common/server-requirements.md`。先读取需求、能力详情和旧工程证据，统一判断全项目服务端必要性；仍需服务时再进入 `private-data-intent-routing.md` 处理服务域与冲突，之后按 `server-artifacts.md` 实施。无需服务时不走默认开放域初始化，旧项目按结论直接原地迁移；未知时继续调查并保留现状。专项规则补充事实后回到同一判断，不重复独立判定。仅资料、咨询、只读或已委托排障/发布的任务沿用前面的专用入口。

**数据库写操作前置检查**：先确认存库需求与 `DATABASE_TYPE`；`cloud_database` 按 `${SKILL_DIR}/references/common/cloud-database.md` 执行。已有明确存库需求时，MySQL 编写或修改 DDL / DML、迁移 / seed / ORM 写入代码，云数据库编写依赖 collection 的代码、调用 DEV 写工具或编写 `cloud-database/` 声明，以及 agent 执行这些写操作（含会迁库的 init / verify 与失败重试）之前，先读 `${SKILL_DIR}/references/common/database-preflight.md`，发现并实际调用项目数据库只读查询工具（MySQL 只传 SQL、不带 `CloudDatabaseQuery`，云数据库传 `CloudDatabaseQuery`）；有工具搜索能力时先搜索再判断工具缺失。根据 DEV / PROD 各自的结构、索引和目标数据证据决定代码、SQL 与声明；DEV 开通后暂不可见、首次发布前 PROD 尚未创建按该 reference 的生命周期分支处理，后者不阻塞生成或 DEV 预检通过后的验收；其他工具不可用或失败按该 reference 记录未知、保留初始化与声明，并在条件恢复后补查。此检查发生在开发阶段，不加入服务启动或业务请求。

## 定位

本 skill 服务**兴趣卡**产品线。完整产物由两部分构成，**一体不可拆分**：

| 产品术语（对外/编排） | 内部实现（目录/技术名，可写代码） |
| --- | --- |
| **兴趣卡** | `opencard/` 子应用（自定义 widget 渲染）+ 根目录 `feed/feed-card.json` |
| **兴趣卡落地页** | 工程主应用 `src/`（Taro 页面）+ 共享 `server/` |

- 本 `SKILL.md` 只承载产品入口、路径约定、场景路由和通用约束。
- 目标工程根固定为 **`/workspace/project/card-app`**（不是 `microapp`）。
- 具体目录、命令、端口、初始化与实现细则通过 `references/` 渐进式披露。
- 面向用户的输出只用「兴趣卡」「兴趣卡落地页」；`opencard`、`feed-card.json`、`dy_card` 等仅供 Agent 内部执行。

**资源与版本一致性**：具体初始化、补装和校验命令以本 Skill 的对应 reference 为准。经路径核对仍缺少必读规则，或脚本不支持文档中的参数时，停止依赖该能力的操作并报告具体不匹配；不得删掉服务域参数、跳过必读规则或改用默认服务域继续。

## 路径约定

- 先解析本文件的绝对路径，再把所在目录记为 `SKILL_DIR`。
- 打开、检索或执行本 skill 内资源时，一律使用绝对路径，例如 `${SKILL_DIR}/references/microapp/microapp.md`。
- 再定位已加载的 `douyin-interest-card-capability/SKILL.md`，把其所在绝对目录记为 `CAPABILITY_SKILL_DIR`。标准安装结构下它与本 Skill 同级，可从 `SKILL_DIR` 的父目录解析；必须以实际加载文件为准，不能用当前工作目录拼路径。
- 客户端 API、组件、服务端 OpenAPI 的索引、原子详情和公共调用规则从 `${CAPABILITY_SKILL_DIR}` 读取；不能把 `CAPABILITY_SKILL_DIR` 复用为 `SKILL_DIR`，也不能回退到已迁除的本地能力索引。OpenCard 小程序跳转的预加载生成规则读取本 Skill 的 `references/opencard/api.md`。
- 若能力 Skill 未加载，或其 `SKILL.md`、索引、命中详情缺失/为空，停止依赖该能力的实现并报告缺少的 Skill 或文件。
- 不要只写 `SKILL.md`、`references/...`、`templates/...` 这类相对路径，工作目录变化时容易读错文件。
- 文件找不到时，从当前 Skill 清单或加载结果重新确认所属 Skill 的实际根目录与当前入口，恢复后重读；仍缺失再报告，不向用户索取内部文件。
- 业务代码只写入已初始化的目标项目；除非用户明确要求修改 skill 或模板，否则不要改 `SKILL_DIR` 下的 `templates/`、`references/` 或脚本。

### 工程根（硬约束）

| 变量 | 路径 |
| --- | --- |
| `APP_ROOT` | `/workspace/project/card-app` |
| `FRONTEND_SRC` | `/workspace/project/card-app/src`（兴趣卡落地页） |
| `SERVER_ROOT` | `/workspace/project/card-app/server` |
| `OPENCARD_ROOT` | `/workspace/project/card-app/opencard`（兴趣卡） |
| `RUNTIME_URL` | `http://localhost:10086/` |

**禁止**写入 `/workspace/project/microapp` 或其它未约定根目录。场景扩展目录由对应路由规定。

## 公共资源

| 资源 | 用途 | 读取/执行时机 |
| --- | --- | --- |
| `${SKILL_DIR}/init.sh` | 初始化 `card-app` 基础模板，并可注入兴趣卡（`opencard/`） | 只按已加载 reference 的命令执行 |
| `${SKILL_DIR}/scripts/install-opencard.sh` | 给兼容的 `card-app` 安装兴趣卡子应用（`opencard/`） | 仅当本轮确需 OpenCard 且工程符合脚本声明的模板前提时执行；旧结构先读兼容 reference |
| `${SKILL_DIR}/templates/taro/` | 兴趣卡落地页基础 Taro + NestJS 模板 | 修改模板或排查初始化问题时查看 |
| `${SKILL_DIR}/templates/fragments/opencard/` | 兴趣卡子应用片段模板（目录名 `opencard/`） | 修改/排查兴趣卡模板时查看 |
| `${SKILL_DIR}/references/common/fullstack.md` | 兴趣卡与落地页共用的前端、服务端、工具调用、UI/UX、校验约束 | 读取具体场景 reference 后必读 |
| `${SKILL_DIR}/references/common/runtime-environments.md` | 三类运行环境、服务端变量判定、前端入口、审核识别及数据库资源边界 | 涉及环境分流、数据库资源选择、预览或部署问题时必读 |
| `${SKILL_DIR}/references/common/server-requirements.md` | 唯一服务端必要性前置判断、全项目证据、存量当前到目标映射与专项结论更新 | 业务生产任务在初始化、开库及写码前必读，先形成必要性结论再处理服务域与冲突 |
| `${SKILL_DIR}/references/common/server-artifacts.md` | 按前置结论执行代码迁移、服务端声明、骨架与产物验收 | 前置判断及所需服务域/冲突处理完成后读取；实现后复核声明与验收 |
| `${SKILL_DIR}/references/common/database-preflight.md` | MySQL 与云数据库写前的 DEV/PROD 只读预检：工具发现、查询参数、证据记录与双环境逐项判断 | 已确认存库需求，且本轮涉及数据库接口、MySQL DDL / DML / 迁库 / seed / 导入，或云数据库 collection / 索引 / 文档写入与 `cloud-database/` 声明及其失败重试前必读 |
| `${SKILL_DIR}/references/common/database-initialization.md` | MySQL 异步迁库、大 SQL 分批与接口依赖就绪 | `DATABASE_TYPE=mysql` 且本轮涉及数据库接口，或编写/执行 MySQL DDL、DML、迁库、seed、导入及失败重试前必读 |
| `${SKILL_DIR}/references/common/closed-domain-readonly-db.md` | 封闭域只读 DB 的环境分流、SQL 限制、代理协议与 verify 约束 | 只有封闭域服务需要读 DB 时读取 |
| `${SKILL_DIR}/references/common/cloud-database.md` | 小程序客户端数据库入口、分端支持与类型缺失判断、云数据库初始化与 PROD 声明、服务端 SDK 合同 | 判断云数据库能否由前端直连时先读客户端章节；`DATABASE_TYPE=cloud_database` 且已确认存库需求，或涉及已有云数据库操作时按全文流程执行 |
| `${SKILL_DIR}/references/common/database-tools.md` | 数据库类型识别、用户说明口径、初始化与项目数据库工具调用 | 识别或说明数据库类型、数据库开通或项目数据库工具调用前必读 |
| `${SKILL_DIR}/references/common/code-quality.md` | 线上 badcase 共性稳定性规则（可选） | 用户要求依据线上 badcase/周报做稳定性检查或预防同类问题时读取；普通生成沿原流程 |
| `${SKILL_DIR}/references/common/business-experience.md` | 业务实现经验与交互验收要点 | 按图片、截图或设计稿还原时，在需求拆解与设计前必读「图片还原要覆盖可识别的交互」；涉及筛选联动、数据数量、重复内容布局、AI 生图、Agent/workflow 结果解析或接口/数据库结果验收时必读对应条目 |
| `${SKILL_DIR}/references/common/leaderboard.md` | 兴趣卡与落地页通用排行榜规范（仅开放域支持、四榜周期、前 100 名展示、按 `DATABASE_TYPE` 建模、卡片同风默认头像池、落地页自动授权弹窗最多 2 次与禁手改名片） | 需求提及排行榜、榜单、积分榜、排名、荣誉榜、冲榜或我的名次时必读 |
| `${SKILL_DIR}/sdk-docs/{taro,opencard}/llms.txt` | SDK 业务 API 的 AI 索引、签名、配置字段和示例 | 按 `fullstack.md`「SDK 文档查阅」从索引定位所需 API；没有详细文档时只补查对应公开导出与类型 |
| `douyin-interest-card-capability`：`${CAPABILITY_SKILL_DIR}/SKILL.md` | 兴趣卡落地页和卡片的客户端 API、组件、服务端 OpenAPI 能力索引与原子详情 | 生成或审查任何平台能力前先加载；按用途阅读能力索引，再读取选中项的详情 |
| `${CAPABILITY_SKILL_DIR}/references/common/openapi/guide.md` | OpenAPI 公共 SDK、授权与 token 管理规则 | 命中 OpenAPI 且原子详情要求读取公共规则时读取 |
| `${SKILL_DIR}/references/common/private-data-intent-routing.md` | 兴趣卡开放域 / 封闭域意图识别、迁移和路由一致性 | 每次生成或改造兴趣卡时，在初始化和写代码前必读 |
| `${SKILL_DIR}/references/common/legacy-project-compatibility.md` | 历史工程续改的只读检查、最小升级、冲突停止条件与状态交接门槛 | 目标工程已存在，且本轮需要续改或判断是否升级时必读 |
| `${SKILL_DIR}/references/common/privacy-service-consent.md` | 封闭域 OpenAPI 调用边界（不增加 Agent 确认） | 准备生成实际高敏 OpenAPI 调用时必读 |
| `${SKILL_DIR}/references/common/card-data-model.md` | **仅兴趣卡**（`opencard/`）的 CardDataModel、dy_card/data、读写分离 | 兴趣卡涉及服务端接口时必读 |
| `${SKILL_DIR}/references/common/first-screen.md` | 首屏资源预加载与真实可交互时间（Actual TTI） | 生成或修改主应用、兴趣卡首屏时必读。按实际资源配置主应用 `preloadDataList`，按各页面真实就绪时机接入 `__lynx_timing_actual_tti`，两者独立判断 |
| `${SKILL_DIR}/references/common/canvas-2d.md` | Canvas 2D、小游戏、逐帧动画等规范 | 仅需求命中 Canvas/游戏/动画且没有 Three.js / WebGL / 3D 信号时读取 |
| `${SKILL_DIR}/references/common/canvas-3d.md` | 兴趣卡与落地页的 Three.js `0.160.1`、Canvas V2 WebGL、Canvas 首帧常驻、模型资源与生命周期规范 | 需求命中 Three.js、Canvas 3D、WebGL 3D、OrbitControls、GLTF/GLB、3D 模型展示或拾取时必读；Lynx 落地页按本轮入口完成 Canvas 配置与初始化 |
| `${SKILL_DIR}/references/microapp/microapp.md` | 兴趣卡落地页入口、适用边界、初始化、命令、主应用实现规范 | 所有场景必读；兴趣卡 UI 不得写在主应用 `src/` |
| `${SKILL_DIR}/references/microapp/audit-compliance.md` | 兴趣卡审核规则与合格/不合格示例 | 首次生产时读取，作为生产要求，不据此验收；用户要求检查时再按指定范围核对 |
| `${SKILL_DIR}/references/microapp/miniapp-open-card.md` | 宿主实际内嵌 `MiniappOpenCard` 的组件、数据隔离与配置约束 | 用户要求内嵌，或封闭域结果需在落地页呈现时必读 |
| `${SKILL_DIR}/references/opencard/opencard.md` | 兴趣卡（`opencard/`）路径、安装、执行、源码范围与校验规范 | 兴趣卡场景必读 |
| `${SKILL_DIR}/references/opencard/closed-domain-card.md` | 封闭域兴趣卡的模式、Schema、服务端与验收 | `private-data-intent-routing.md` 判为封闭域，或用户明确要求封闭域时必读 |
| `${SKILL_DIR}/references/opencard/feed-card-shell.md` | 兴趣卡外壳 `feed/feed-card.json` 流程、素材与 `BgmConfig` 播放策略 | 兴趣卡场景必读；改自动播放、进落地页的播放行为或背景音乐压低音量时必读 |
| `${SKILL_DIR}/references/opencard/bgm-catalog.json` | 兴趣卡 BGM 曲库兜底（按 `summary`/`tags` 匹配；全部条目可作循环 BGM） | 用户明确要求曲库/默认音乐，或生成失败需要兜底时必读 |
| `${SKILL_DIR}/references/opencard/bgm-pe.md` | 调 `mm_tool_music_*` 前的 PE 编译规范（风格/BPM/循环禁令；无人声用 `is_instrumental`） | 写 `BgMusicUrl` 默认优先读取；仅显式曲库/默认音乐或失败兜底路径可不读 |
| `${SKILL_DIR}/references/opencard/taro-dsl.md` | 兴趣卡 Taro DSL / TSX 输出层约束 | 生成或审查兴趣卡页面/组件/TSX 时读取 |
| `${SKILL_DIR}/references/opencard/components.md` | 兴趣卡组件白名单与属性边界 | 涉及组件导入、图片资源、Canvas 时读取 |
| `${CAPABILITY_SKILL_DIR}/references/opencard/runtime.md` | 兴趣卡 Taro 运行时调用约束与 `useCardTaro` | 涉及 API / useCardTaro 时读取，并继续检索对应 API 原子详情 |
| `${SKILL_DIR}/references/opencard/api.md` | OpenCard 小程序跳转预加载规则 | 页面存在实际小程序跳转时读取“小程序跳转预加载”章节；无跳转不生成 `preloadMiniApp`，主应用首屏资源另行判断 |
| 目标工程 `DESIGN.md` | 视觉/布局的唯一来源（douyin-interest-card-design 产出；含选中 Layout / Component 参考、适配方案与 Taro 参考路径） | 实现 `opencard/src` UI 前必读；没有则先走 douyin-interest-card-design |
| `${SKILL_DIR}/references/opencard/rendering.md` | 兴趣卡 Lynx CSS **能力表**（某属性是否可用），不是视觉规范 | 实现或改写参考 CSS 前读取 |

## 场景路由

本产品线**只有一条生产链路**：兴趣卡 + 兴趣卡落地页。不弹形态选择，不生产「仅卡」或「仅落地页」，不做数据型独立分支。

**硬约束（reference 读取）**：

下列服务域流程只消费 `server-requirements.md` 的已确认结论：无需业务服务时按 `server-artifacts.md` 实施，不进入默认开放域初始化；仍需服务时再处理服务域与冲突，未知时继续调查并保留现状。

1. 必须先读 `${SKILL_DIR}/references/microapp/microapp.md`，确认落地页入口、`APP_ROOT=/workspace/project/card-app`、初始化边界。
2. 必须继续读 `${SKILL_DIR}/references/opencard/opencard.md`；主应用规则不得外溢到 `opencard/`，除非 opencard reference 明确要求复用。
3. 写任何兴趣卡代码前须确认已存在 `opencard/`。新工程按 reference 初始化；已有工程缺少 `opencard/` 时先读兼容 reference，只有确认本轮需要且脚本前提满足后才补装，不能覆盖或重建旧工程。
4. **兴趣卡视觉/布局**：以目标工程 `DESIGN.md` 为准（由 douyin-interest-card-design 产出）。没有则先产出，再按文档实现 `opencard/src` UI。本 skill 不维护 token、widget 视觉 CSS。Layout / Component 仍是参考，不是固定模板；命中时必须按 DESIGN.md 路径实际读取 `example.tsx` / `example.css`，再结合当前业务适配。实现或改写参考 CSS 前读 `rendering.md`。
5. 兴趣卡 UI **只写** `opencard/src/`；兴趣卡落地页写主应用 `src/` + 共享 `server/`。
6. **先判服务域，再初始化或写码**：读取 OpenAPI 原子详情 与 `private-data-intent-routing.md`，将数据需求匹配到具体能力；命中封闭域高敏方法时，兴趣卡 CardData 和 `/api/dy_card/data` 路由到 `closed-domain-server/`。已有工程先判定当前服务域；缺少 `card-routing.json` 时不得推断服务域。已有开放域工程首次接入封闭域能力，且三项依赖事实均为 false 时，直接执行 `migrate_open_to_closed`，不调用 `ask_user_question`；存在外网 / 写库冲突且用户尚未作出选择时，先询问是否取消全部冲突能力，用户明确确认后才迁移。用户已拒绝或只同意取消部分冲突能力时，保留现状并结束本轮，不再追问剩余能力。封闭域转开放域仍须先确认取消相关账号数据能力。 需要确认时直接调用工具，不能只在正文模拟问题和选项；确认前保持工程不变。问询使用 reference 中的短模板，问题不超过两句；取消选项只写需取消的具体能力，另一项保留现状并停止本轮，正文及问询均不重新命名或描述替换卡片；使用业务语言，不向用户暴露服务域名称、内部 action 或工程路径。新项目初始化不属于域切换。封闭域卡只通过 `queryClosedDomainReadOnly()` 读取开放域业务数据；OAuth 授权不等于服务域确认。不得展示卡型选择或凭关键词猜测服务域。
7. 封闭域 OpenAPI 按 `privacy-service-consent.md` 的调用边界直接实现，不增加使用确认；已判定迁移时立即同步静态模式、CardData、路由和接口目录，迁移后重新读取并核对。用户已明确拒绝相关数据使用时停止该能力，不以公开数据伪装替代。混合新项目中，商品目录等非卡片业务在开放域初始化和写库，封闭域卡仅读取最小结果。
8. 用户要求内嵌，或经 OpenAPI 判定的封闭域结果及其派生 UI 需在落地页呈现时，读取 `miniapp-open-card.md` 并由宿主渲染容器；请求、处理和 UI 留在 `opencard/`，不得转运到普通 `src/` 或 `server/`。仅在 Feed 卡内使用封闭域能力时不额外内嵌。承载当前卡片须使用非空 `OPEN_CARD_ID` 和 `appId={OPEN_CARD_ID}`；不得以平台判断控制组件展示。

**仅本轮命中封闭域能力且历史工程缺少对应服务时**：按 OpenAPI 原子详情 与 `private-data-intent-routing.md` 完成服务域判定及必要的冲突确认后，先按 `${SKILL_DIR}/references/common/legacy-project-compatibility.md` 从当前 Skill 的 `templates/taro/closed-domain-server/` 引入独立的 `${APP_ROOT}/closed-domain-server/`，接入 workspace、启动、构建与 pack，再迁移卡片接口。`install-opencard.sh` 不会创建该服务；已有目录只合并缺失能力，不覆盖用户实现。服务未运行或未生成独立服务包，都不能视为迁移完成。 若迁移后需由宿主内嵌卡片，还须按该 reference「历史项目的内嵌卡预览兼容检查」核对 CLI / 自有启动器与实际 runner 的参数传递及宿主预览；仅升级 runner 不算完成接入。 未命中封闭域能力时，不因缺少 `closed-domain-server/` 补建服务或迁移接口。

| 场景 | 触发词/信号 | 必读 reference |
| --- | --- | --- |
| 新建个人页作品（外场默认） | 外场首次创作 / 新建项目（默认直接按个人页作品生成，无需用户显式指定“个人页作品”）；或用户明确要求新建个人页作品 | 先读取 `${SKILL_DIR}/references/common/post-card-differences.md`，初始化后直接按个人页作品规范实现并准备 BGM |
| 已有个人页作品续改 | `config/card-routing.json` 中 `cardType=post`（含默认新建或已升级的作品） | 先读取 `${SKILL_DIR}/references/common/post-card-differences.md` |
| 存量兴趣卡升级为个人页作品 | 用户明确要求将现有兴趣卡升级为个人页作品，如“升级为个人页作品” | 先重新读取 `${SKILL_DIR}/references/common/upgrade-to-post.md` |
| 兴趣卡 + 兴趣卡落地页（默认） | 兴趣卡、兴趣卡落地页、生成卡、卡片主题/样式/场景；以及历史同义：Feed 卡、自定义 Feed 卡、opencard、用户异形卡、小花卡 | 首次生产时先读 `audit-compliance.md`，再读 `microapp.md`、`opencard.md`、`fullstack.md`；涉及服务端接口再读 `card-data-model.md`；页面/组件/TSX 读 `taro-dsl.md`；组件属性/图片资源/Canvas 读 `components.md`；API/`useCardTaro` 读 `api.md`；视觉/布局/CSS 效果读 `DESIGN.md`；Lynx 属性能力读 `rendering.md` |
| 兴趣卡落地页改造（工程已含 opencard） | 改落地页、加页面/接口、扩展功能；只修改本轮涉及的部分，保留未涉及的卡片业务 | 先读 `microapp.md` + `fullstack.md`；若同步改卡再读 opencard 系列 |
| OpenCard 状态共享 / 落地页交接（仅封闭域） | OpenCard 使用封闭域模式，且需求明确要求 Feed 跳转后，由落地页内嵌卡保留并恢复用户在 Feed 中产生的交互状态 | 读取 `${SKILL_DIR}/references/opencard/state-sync.md`；内嵌方式读取 `${SKILL_DIR}/references/microapp/miniapp-open-card.md`。 |
| Canvas/小游戏/持续动画 | Canvas、画布、游戏、粒子、`requestAnimationFrame`，且没有 Three.js / WebGL / 3D 信号 | 先读所属场景 reference 和 fullstack；普通 2D 绘制再读 `canvas-2d.md`，SAR 引擎不直接套用普通 2D 游戏工具 |
| Three.js / Canvas 3D / WebGL | Three.js、threejs、Canvas 3D、WebGL 3D、OrbitControls、GLTF、GLB、3D 模型、3D 拾取 | 先读所属场景 reference 和 fullstack，再读 `canvas-3d.md`；兴趣卡侧还须读 `components.md`、`api.md`、`taro-dsl.md`、`rendering.md`；同一需求另含独立 2D 绘制时才同时读 `canvas-2d.md` |
| SAR 游戏制作 / 卡内试玩（sar_game） | 仅当本轮 query 明确指定用 SAR 引擎或 SAR 制作或修改游戏 | 先读 [SAR 总入口](references/sar/sargame.md)，2D 加载 `sar-2d-game`，3D 加载 `sar-3d-game` 的制作规范；按总入口的[音频接入与验收](references/sar/sargame.md#背景音乐与其他音频资源)在两端接入循环 BGM 与玩法音效，联合构建关闭 Feed BGM；按端读取[落地页接入](references/sar/docs/fullapp/integration.md)或[卡内试玩接入](references/sar/docs/card/integration.md)；卡端新建或修改隐藏恢复、加载、输入时读取[生命周期](references/sar/docs/card/lifecycle.md)，长按按卡内接入执行；卡端源码索引仅在定制或报错时读取，构建与交付按总入口执行 |
| 排行榜 / 积分榜 / 荣誉榜 | 排行榜、榜单、积分榜、荣誉榜、排名、冲榜、我的名次、Top 榜 | 先按 `private-data-intent-routing.md` 完成写库依赖与服务域判定（仅开放域支持排行榜，封闭域不支持），再读 `${SKILL_DIR}/references/common/leaderboard.md`、`card-data-model.md`、`database-tools.md`（按 `DATABASE_TYPE` 继续读 `database-initialization.md` + `database_specification.md` 或 `cloud-database.md`）；涉及落地页授权同步核对 `microapp.md`「隐私协议」 |

触发词归一化：忽略大小写、空格和中英文间隔。历史说法「自定义 Feed 卡 / Feed 卡 / 小程序落地页」在本 skill 内一律映射为「兴趣卡 / 兴趣卡落地页」，**不向用户询问 Feed 卡类型**。

`custom_schema` 是已废弃的输入别名：在意图识别或只读决策阶段，只能归一为**固定 OpenCard**；不得把它解释为 JSON Schema、Feed 卡类型或模板契约，也不得因这个词提及、读取或生成 `feed/feed-card.json`、`feed/custom-card-schema.json`、`TemplateType`、`TemplateStyleType` 或 `custom_component`。后续已经进入常规兴趣卡实现时，是否生成卡片外壳文件只由默认产品链路决定，不是由该历史别名触发。

OAuth 的能力解释、授权与实际实现按 `private-data-intent-routing.md`「OAuth 判定与任务范围」处理；不因接口需要 OAuth 就判为封闭域，也不限制用户回复为固定句式。

服务域分析属于内部决策。等待切换确认时，正文与 `ask_user_question` 都只展示简短业务问题、影响与继续/停止选项，不展示内部服务域名称、action、接口 key、配置路径或迁移方案；不要先输出技术分析再询问。尚未回答时等待，拒绝或含糊时保留现状并结束本轮。确认后的实际实施保留既有 UI，局部合并卡片配置、路由和相关接口，再执行 `build:pack`、核对产物并运行 `pnpm verify`；未运行时如实说明。

## 标准工作流

以下是普通业务流程；SAR 游戏按场景路由的总入口执行，宿主服务域、数据安全与卡片公共约束仍适用。

**服务端判断与产物**：按 `server-requirements.md` 先形成必要性结论，仍需服务时完成 `private-data-intent-routing.md` 的服务域与冲突处理，再按 `server-artifacts.md` 初始化或原地迁移。实现后、验证和打包前按后者复核代码、路由及逐域 Empty 声明；业务依赖变化时先更新前置结论。

**服务端声明一致性**：按 `references/common/server-artifacts.md` 分别声明服务域与部署方式。`cardData.serviceDomain` 始终为 `open` 或 `closed`，供前端能力、数据库和构建使用；无服务端仍保留该字段，只将 `server_deploy_mode` 设为 `none`、两域 Empty 设为 `true`、业务路由设为空。verify 按 Empty 跳过业务服务探测，仍检查真实业务注册和请求；不得把服务域改成 `none` 或仅翻标记绕过校验。

**使用边界**：`pnpm verify` 检查工程能否构建、服务与基础运行是否正常；E2E 检查真实交互、跳转和业务结果，关键截图另做视觉复核，三者不能互相替代。verify 按编排 prompt 的触发规则执行，不重复拆跑内部检查。

**生成与续改 E2E 门禁**：首轮同步创建主路径用例，在 verify 后完成无图功能检查和关键图复核。非首轮只维护并运行受影响 Case：预期变化同步改脚本，新增行为或缺陷修复补最小用例，可见变化再复核同范围关键图；影响不明时才全量，无预览影响可跳过并说明依据。具体流程按同级 `douyin-interest-card-browser/references/e2e.md`，不得用手动 CLI 代替可重跑用例。

PCSDK 功能排障先区分工具未派发与业务未完成；按 browser Skill 在复现前准备 network/日志 cursor，保留失败证据与缺失标记，再交 Debug 流程定位 handler、请求和状态，不事后补监听或盲目重放。

1. 解析 `SKILL_DIR`，先按入口分流，再读 `microapp.md` 与 `server-requirements.md`；按其顺序读取需求、能力详情及已有工程证据，形成必要性结论，仍需服务时再处理 `private-data-intent-routing.md` 的服务域与冲突。之后读 `opencard.md`、`server-artifacts.md` 与其它必要 reference；首次生产时同时读 `audit-compliance.md`，作为生产要求，不据此验收。读取与前置决策完成前不要初始化、开库或写业务代码。
2. 从 reference 取得目标根目录（**必须为** `/workspace/project/card-app`）、源码目录、真实服务域、初始化/补装、启动/构建/lint 与校验 URL；从 common 取得前后端与校验约束。
3. 若目标项目不存在：按服务域执行 `bash "${SKILL_DIR}/init.sh" /workspace/project/card-app --with opencard --opencard-service-domain <open|closed|none>`。若已存在：先按 `legacy-project-compatibility.md` 检查工程；缺 `opencard/` 且确认符合最新模板前提时执行补装。已存在 `opencard/` 时按 `server-artifacts.md` 局部续改；服务依赖或服务域变化由 Agent 同步相关代码、入口和实际依赖，保留默认接口、UI 与身份。**禁止** re-init 覆盖已有业务代码。
4. 实现前探查真实文件：`package.json`、workspace、源码目录、配置、组件、网络层、服务端模块。读取片段不代表完整文件；修改前按 `fullstack.md`「工具调用策略」核对首行与读取范围，禁止按截断片段整文件覆盖或补重复 import。
5. 业务数据流：按 `server-requirements.md` 的必要性结论选择真实随包内容、前端计算、前端直连云数据库或服务端实现，不用本地常量冒充实时数据或接口结果。何时设计 DB、是否开通以编排 prompt 的存库需求判定为准，不要自行推断。确认涉及数据库后，在编写/执行 DDL、DML 或云数据库写入、声明前先完成本 Skill 的“数据库写操作前置检查”，不能等到 SQL 或声明写完、写入失败后才查询。兴趣卡服务端 → 先读 `card-data-model.md`，定 `types.ts`，再实现 `/api/dy_card/data` 与 `resolveCardData()`。需要服务端的落地页业务 → 按 `fullstack.md` 先验收 server，再写前端；前端直连分支验收实际 SDK 读写。
6. 若用户指定飞书文档/表格/Base/云盘/在线文件作数据源并要求导入落库：必须真实访问解析后再写库；飞书文档用文档类工具、表格用表格类工具。读取失败则暂停并说明，禁止用 mock 冒充。
7. 视觉/布局/样式 CSS 以实现侧 **`DESIGN.md`** 为准（douyin-interest-card-design 产出）。读取 Layout / Components、参考资产路径、各状态信息组织、Header / Footer 决策和适配方案；实际读取选中的 `example.tsx` / `example.css` 后按业务适配，不整份复制。Widget 只负责宿主 Feed 卡内的自定义区域；宿主展示业务标题，并根据 `feed/feed-card.json` 的 `Button`、`ContentInfoList[0].PageIndex` 和 `ContentInfoList[0].PageURL` 提供进入落地页的入口。宿主元素不属于 Widget DOM，卡内不重复业务标题，默认不重复同语义入口。只有用户明确要求，或 `DESIGN.md` 记录已确认玩法需要在特定卡内状态提供落地页入口时，才实现真实跳转，目标须为本次工程中已存在的页面。保留模板的 `.widget-root` / `.widget-body` / FMP 和可选 Header、Footer 的同级关系；修改 `app.css` / `index.css` 前读取完整文件，优先局部修改，不能覆盖壳层，也不新建 `layout.css`。视觉值按 `DESIGN.md`，实现 CSS 先用 `rendering.md` 过滤 Lynx 能力。没有 `DESIGN.md` 时先走 douyin-interest-card-design。涉及排行榜时，`DESIGN.md` 须明确双端承载（卡内无滚动离散翻页 + 落地页结算前 3 摘要与完整前 100 名）并按本卡视觉风格规划 3～4 张 `1:1` 默认头像物料。
8. 首次有实际内容后，或用户明确要求补齐/修改基础信息时，按 `microapp.md`「基础信息」执行 `microapp_get_data_info → 构造非空 MicroAppInfo 补丁 → microapp_save_data_info → 同 AppID 回读确认`。只补空项或用户指定的修改项；已有字段齐全且未要求修改时跳过保存。禁止空对象保存，未回读确认不得宣称已补齐；搜索别名/搜索标签与隐私协议细则见同文件。
   本轮通过 `microapp_add_user_privacy_setting` 新增隐私项后，AI 在验证命中 JSAPI 前必须自行刷新右侧兴趣卡落地页模拟器；刷新后仍加载旧配置时再自行重启模拟器，等待页面就绪后重试原操作并核对实际结果。不能把刷新或重启转交用户，也不能用代码热更新、重新构建或等待代替模拟器页面重载；浏览器工具不可用时明确记录未验证，不得宣称隐私配置已在预览中生效。
9. 普通业务全部代码完成后执行 `pnpm verify`（见 `fullstack.md`）；纯文案替换的校验规则见编排 prompt。阻塞时说明失败阶段与未验证项。需要操作兴趣卡 Feed / PCSDK 落地预览时，读取同级 `douyin-interest-card-browser/SKILL.md`：可重跑的业务路径优先按下一项维护并执行项目 E2E；`pcsdk.mjs` 仅补充用于写用例前探索、一次性诊断、E2E 尚未封装的底层能力和未知结果对账，不手写 frame/CDP 探针，也不以手动 CLI 代替首次交付主路径。两种入口都不替代项目 verify。按其结果验收规则区分动作执行与业务通过；控件漏识别或结果未核对时保留未验证项，不总结为全部正常。
   Canvas 点触使用共享 CLI 的画布 ID 与相对坐标；长过程用条件等待，失败先读回执中的最后观测，不自建坐标脚本或固定 sleep 链。
   首次生成可运行内容后，按 `douyin-interest-card-browser/references/e2e.md` 仅在工程没有 PCSDK 套件时安装 `test/e2e/`。已有套件直接按项目代码维护，不再安装、升级或检查版本；非首轮只维护并无图运行受影响 Case，可见变化再复核同范围关键图，测试脚本有变化才做对应测试 `--check`，影响不明时才全量。未覆盖或未读图不得标为通过。
   命令以项目内指南、`--help` 和实际导出为准，缺少本轮必要能力才局部补齐；仅非首轮确认无可见变化时可用本地支持的 `--visual not-required` 并说明依据，首次交付、可见变化或影响不明保持默认视觉门禁。共享改动补相邻主路径，报告未加载和未覆盖范围。
   需要视觉验收时，等本批测试与截图完成后，并行读原图，分别给出结论，再批量登记；视觉复跑缺少原报告要求的图时仍未完成，超时取消 CLI 后仍须先对账，不自动重放；细则见项目 `E2E_GUIDE.md`，未读图不能标通过。

推荐顺序：**初始化（默认个人页作品） → 兴趣卡 → 兴趣卡落地页 → 基础信息（含 searchAlias/searchTag）/隐私协议 → 校验 → 截图检查 → 封面判断与按需制作（新建默认执行；存量仅 post）→ 交付**。

用户指定的触发点与结果优先于设计参考；默认玩法只补当前需求未指定的部分，不套用到独立需求。解析态按 `DESIGN.md` 替换或精简选项，避免与题图、题干、解析、操作堆叠。兴趣卡跳转目标必须是本次落地页工程中已存在的页面路径。

## 截图检查

**SAR 游戏例外**：通用截图流程可省略，仍按 [SAR 总入口](references/sar/sargame.md) 完成代码校验、联合构建、产物同步和本轮适用的[音频验收](references/sar/sargame.md#音频验收)。新接入 SAR 卡内试玩画布，或涉及卡内画布尺寸、留白、裁切、点击偏移时，执行[卡内画布尺寸排查与验收](references/sar/sargame.md#卡内画布尺寸排查与验收)。以下通用截图要求适用于普通业务。

代码校验完成后，按 `douyin-interest-card-browser` 维护并运行项目 E2E，完成无图功能检查和本轮关键图目检。兴趣卡使用默认 feed 场景。可重跑路径仍以项目 E2E 为准，临时探索和诊断才使用共享 `pcsdk.mjs`。

个人页作品（`cardType=post`）使用 `--preview-scene post` 指定宿主预览场景。个人页作品按“交付前检查”判断是否需要更新封面；需要时执行 `interest-card-cover` Skill。

## 通用约束

- 生成 `MiniappOpenCard` 时必须显式传 `initData` 普通对象；没有初始化数据写 `initData={{}}`，不得省略或传 JSON 字符串、数组、`null`、`undefined`。详细参数约束见 `references/microapp/miniapp-open-card.md`。
- 封闭域 Feed 点击后需在详情页展示卡片结果时，默认在宿主 detail 页用 `MiniappOpenCard` 承接，不建议放在首页 index；用户明确要求首页内嵌时按其需求实现。宿主跳转路由与卡内 `path` 的区分见同一 reference。

- 宿主 `card-app/` 使用 `pnpm` 管理依赖和执行脚本。
- 除抖音 AI 平台的 api-key 外，不要硬编码密钥、数据库凭据、完整域名或 `localhost` 到业务代码。
- 默认交付可运行产物。仅当用户明确表达只看视觉效果、静态设计或无需真实功能时，才允许纯视觉稿中的控件仅作展示；用户明确要求可交互原型、暂不接后端或使用示例数据时，可以使用本地数据，但交互与状态变化仍须可用。只说“先做一版”或“初版”不代表允许假交互。
- 可运行产物中，用户操作、状态变化、数据展示和最终结果须前后一致；所有表现为可操作的控件都须具有与其语义一致的行为和可见反馈。具体实现规则见 `references/common/fullstack.md`「UI/UX」。
- 是否开库以编排 prompt 的存库需求判定为准。待办 / 打卡 / 连击玩法或用户选择助手推荐方案，不等于要求数据库持久化；无存库需求时不新增存储实现、不调开通工具。存库需求沿用当前工程中用户此前已明确且未撤销的要求，不因本轮只回答玩法选择而清空；助手自行建议不算授权。有存库需求时必须先读取 `DATABASE_TYPE`：`mysql` 按 `fullstack.md` 执行 MySQL 流程，`cloud_database` 必须读取 `cloud-database.md`，禁止同时生成两套存储。`{{HasCalledDatabaseInitTool}}` 为 `false` 且需要首次开通时，按 `database-tools.md` 选择支持当前类型的初始化工具并显式传对应参数，再写相关实现；不得先写存储代码再补判定。
- 涉及数据库识别或向用户说明时，先读 `${SKILL_DIR}/references/common/database-tools.md`，核实当前项目实际 `DATABASE_TYPE`，按其引用的类型映射说明关系型 MySQL 或文档型云数据库；类型未确认时不猜测。工具名、脚本名、云托管与用户措辞都不构成类型依据；初始化与操作统一按该文档执行。
- 排行榜仅开放域支持（封闭域因无法写业务数据库不支持排行榜）：当用户明确要求排行榜 / 跨用户排名（而非仅点选助手推荐的玩法候选文案）时，属于真实持久化写库需求（`hasOpenDatabaseWriteDependency = true`），默认走开放域 `server/` 并按 `DATABASE_TYPE` 开通对应存储，严禁用本地 `Storage` 或内存假数据冒充多人榜单；与封闭域高敏账号数据能力同卡出现时一律按 `private-data-intent-routing.md` 先执行冲突问询。
- 外部数据源初始化 DB 时，先完成真实读取、解析和映射，再按 `DATABASE_TYPE` 落库：MySQL 的 `dev` 可在预检后通过 SQL 写入、`prod` 沉淀幂等 SQL / seed；云数据库的 `dev` 在预检后使用 `cloud-database.md` 指定的项目数据库工具、`prod` 按 PROD 预检结果生成 `cloud-database/seeds/` 声明。两类 `prod` 都禁止 Agent 直连写库。
- 第三方导入（含类型）、图标名、组件导出、Hook 必须核对实际 `export`；内部声明不等于公开导出，缺失时修调用侧，不修改依赖包补导出。细则见 `fullstack.md`「工具调用策略」。
- 当前 SDK 化 Taro 落地页模板使用独立包 `@open-dy/lucide-taro`，面向模型可按 `lucide-react` 的图标名和组件 API 理解；Taro 业务代码统一从 `@open-dy/lucide-taro` 导入，不要生成 `lucide-react`。OpenCard 不安装或使用该图标包。
- 优先复用模板已有组件、网络层、工具函数和服务端封装。
- 前端调用服务端接口必须兼容超时、网络异常、HTTP 错误和业务失败，提供可恢复的反馈并保留用户输入与已有有效数据，避免白屏、无限 Loading 或假成功；实现细则见 `references/common/fullstack.md`「服务端接口异常与前端体验」。
- 落地页默认使用 Taro 标准组件；兴趣卡（`opencard/`）默认无页面跳转和 TabBar。
- **禁止**在业务代码中编写 H5 / Web 端兼容分支：不要 `Taro.getEnv() === WEB` 双端降级、不要为 Camera/Map/Video 等写 H5 占位、不要按浏览器 DOM 思路实现。业务按抖音端（TT / OpenCard）语义编写；预览链路由模板内置能力承接，Agent 不得改写。
- 兴趣卡视觉/布局按 `DESIGN.md`，各状态无重叠、无裁边。禁止 CSS `@media` 和纵向滚动；空间不足时删减内容，不用覆盖或裁切硬塞。使用纵向 Flex 时先明确高度来源和余高去向，不让无关的同级区域同时增长；可选 Header / Footer 在当前状态无内容时不渲染。
- MySQL 与云数据库改动都按入口的“数据库写操作前置检查”执行，在计划中单列 DEV 与 PROD 只读预检；写 SQL、调用 DEV 写工具、编写声明或执行写操作前记录 `APP_ENV`、`EnvType`、`ProjectId = APP_KEY`、查询结果与代码/SQL/声明决策。MySQL 只有两侧预检均成功且同一表/列/索引/业务键数据均存在并符合目标，才考虑省略该项重复初始化；任一侧缺失、不符或未知都不能据此跳过，发布必须保留完整迁移链路。云数据库按 DEV 证据决定是否省略 DEV 工具写入，PROD 声明始终补齐代码依赖的集合与索引，数据操作按 PROD 证据与用户意图生成。
- 启动服务不得等待 SQL；迁库在独立 worker 异步执行，无关建表/写入/超大导入不阻塞服务与无依赖接口。依赖未完成/失败的 503 必须穿透 service/controller/响应包装层，包括卡片数据接口；禁止改成 HTTP 200、`success: true` 或默认演示数据。显式 `pnpm init-mysql-db` / `pnpm verify` 仍等待迁库结果，不能为通过验收吞掉错误。
- 已按编排 prompt 确认数据库需求并处理开通动作后，允许先完成不依赖真实连接的代码；外部服务也可先完成此类代码。仅 MySQL 使用 `pnpm init-mysql-db`；云数据库按 `cloud-database.md` 执行 DEV 工具初始化和 PROD 声明校验。
- 若用户 query 想要 AI 功能但未指明接入方式，优先调用 `ai-platform-llm-skill`。

- OpenAPI：准备调用抖音 OpenAPI 时必须先读 `${CAPABILITY_SKILL_DIR}/references/common/openapi/guide.md`；通过 `@open-dy/ai_coding_sdk/openapi` 使用，禁止生成项目内 `server/src/lib/openapi.ts`。
- 服务端涉及数据库或系统命令时，必须严格遵守 `${SKILL_DIR}/references/common/fullstack.md` 中的“SQL / 命令注入防护”；禁止通过拼接 SQL、`exec` / `execSync` / `sh -c` 等方式让前端可控输入直达数据库或 shell。
- 生成代码保持模块化；业务接口不要堆在模板示例入口。
- 仅开发/预览控制台噪声且不影响业务时忽略，不改工程绕开。

## 交付前检查

- 外场新建工程默认已是 `cardType=post` 个人页作品；个人页作品的新建、升级和续改均已按 `${SKILL_DIR}/references/common/post-card-differences.md` 实施，并核对 `feed/feed-card.json` 顶层的 `BgMusicUrl`。缺失或不合规时按作品差异规范补齐并通过 Feed 校验，即使本轮未改卡片 UI 也要检查。

**个人页作品封面收口（新建外场项目及 `cardType=post` 的代码生产或修改任务）**：按原流程完成本轮校验后，先处理封面，再调用 `done`。新建、升级及已有 `post` 工程续改均先按 `interest-card-cover` 第 0 节核对制作与资料回写决策，只有允许补齐或已确认替换时才制作、看图并保存封面：

1. 结合本轮改动，判断现有封面是否仍准确呈现作品的标题、主体内容、背景和入口。不能仅因已有封面就跳过判断；无法判断时先查看已有封面。
2. 没有封面、本轮改动影响封面呈现或用户明确要求更新封面时，读取并执行 `interest-card-cover` Skill。先按第 0 节判断状态、权限及替换授权，再执行制作流程；需要确认或不允许编辑时保留已有封面，说明原因并继续交付原代码与预览。
3. 用户未要求替换且确认现有封面不受本轮改动影响时，保留已有封面，不重复制作。
4. 制作失败或 Skill 缺失时，沿用封面 Skill 的执行预算和失败处理，说明封面未更新及原因，继续交付代码与预览。
5. 正式封面制作成功后，按 `interest-card-cover` 的“上传正式封面并保存卡资料”完成 URL 回写及同 AppID 回读；补齐或已确认替换的封面须同步更新资料 URL，不因原字段非空跳过回写。生成文件、展示附件或保存工具返回成功不能代替回读确认，未确认时明确说明封面资料保存未完成。

- SAR 游戏按[音频验收](references/sar/sargame.md#音频验收)核对循环 BGM、玩法音效和切换生命周期。首轮或共享音频变更检查两端，单端变更检查受影响的一端。记录实测结果和未验证项。
- 改动首屏时，按 `${SKILL_DIR}/references/common/first-screen.md` 核对预加载清单与实际消费 URL、失败回退，以及遮罩撤下和主交互就绪后的 TTI 上报。
- 涉及持续渲染循环时：按 `${SKILL_DIR}/references/common/canvas-2d.md` 第 4 节核对引擎 pause/resume、隐藏停止、显示恢复与切换幂等；保留原有状态，不影响非渲染任务。
- 工程根为 `/workspace/project/card-app`，未误写 `microapp`。
- 本轮涉及前端服务端接口调用时，按 `fullstack.md`「服务端接口异常与前端体验」核对超时、网络异常、HTTP/业务失败及重试恢复，确认加载状态会结束、用户输入不会丢失，未验证项如实说明。
- 已读并遵循 `microapp.md`、OpenAPI 原子详情、`private-data-intent-routing.md`、`opencard.md` 等命中 reference。
- 用户提到场景启用中的抖音侧边栏、抖音 Feed、抖音搜索时，这三项都是这张兴趣卡本身，按兴趣卡和落地页处理。驳回原因看不清时，先请用户发驳回截图，看清后再改。
- 用户要求按审核标准检查时，已读取 `audit-compliance.md` 并按用户指定的范围核对。原因清楚后，先修反馈中的问题及同类问题；用户要求全面检查时，逐条核对并修复命中项。
- 已初始化或补装 `opencard/`；兴趣卡 UI 在 `opencard/src/`，未误写主应用 `src/`。
- 已重新读取并核对 `config/card-routing.json`、构建产物中的 `isClosedDomain`、`cardData.routes` 与实际 CardData 接口目录；封闭域使用 `closed-domain-server/`，开放域使用 `server/`；两者都按 [Feed Schema 选择规则](references/opencard/feed-card-shell.md#选择-feed-schema)核对实际使用的 Schema。
- 改动兴趣卡 UI 时：底板（`.widget-root` 半透明圆角面板，非透明、1px 边、四角 12px）与 Lynx CSS 机械禁写由 opencard `pnpm lint` 覆盖；`CardBackgroundUrl` 已按四步写入 `feed-card.json`（不是一次生图 9:16）；普通兴趣卡的 `BgMusicUrl` 必填且**只配在 `feed-card.json`**（宿主播放），禁止在卡代码里自实现背景音；默认先读 `bgm-pe.md` 并按卡片内容调 `mm_tool_music_*` 生成（`is_instrumental: true`，必传 `name` 短中文曲名，prompt 不写无人声）；只有用户明确要曲库/默认音乐或生成失败才按 `summary`/`tags` 匹配曲库兜底，禁止省略或空串；300/436 档核心内容可读，Body 按内容类型伸缩或留白，不以滚动兜底。
- 改动兴趣卡页面/组件/TSX 时：保留模板唯一 Actual FMP 标记并挂在 Body，不在条件分支或业务组件新增标记；不重复宿主业务标题或无明确需求的宿主落地页入口；若明确要求卡内入口，确认目标真实存在且 handler 与反馈可用；已通过 `pnpm --dir opencard lint`。
- 答题卡已检查默认、长内容、解析和结果态，无重叠、无裁边；解析态按 `DESIGN.md` 替换或精简选项。
- 兴趣卡涉及服务端时：已按 `card-data-model.md` 完成类型、`/api/dy_card/data`、`resolveCardData()`。
- 命中排行榜能力时：已按 `${SKILL_DIR}/references/common/leaderboard.md` 核对——① 仅在开放域实现，按 `DATABASE_TYPE` 完成持久化，完整榜单上限前 100 名（不足 100 人按真实人数展示，未截断为 3 条、未填充「虚位以待」假行）；② 兴趣卡通过 `/api/dy_card/data` 一次下发四榜全态精简数据并采用固定条数离散翻页（无纵向滚动），落地页支持浏览完整前 100 名，双端底部「我的名次」栏均为不透底实心背景；③ 落地页已实现「未授权用户前 2 次进入落地页自动弹授权引导窗 → 累计自动弹满 2 次未授权（或已同意授权）后进入落地页不再自动弹窗 → 排行榜内手动点击『授权头像昵称』按钮仍可触发」，未授权用户绑定 `用户_<短码>` 与本卡同风 `1:1` 默认头像，且前后端均禁止手动改名或自传/手填头像；④ `searchAlias` / `searchTag` 未误写「排行榜」等审核红线词。
- 新建兴趣卡或本轮改变业务依赖时：已按 `server-artifacts.md` 核对两域产物标记及实际取数；纯前端无初始数据时可从随包数据渲染。
- 命中普通 Canvas 2D 时：已按 `canvas-2d.md` 完成初始化。
- 图片保存已在目标环境核对文件内容、保存结果和失败重试，记录浏览器或真机的实际验证结果。
- 命中普通 Three.js / Canvas 3D 时：只使用 `@open-dy/threejs`；Canvas V2 WebGL、API 注入和生命周期释放已按 `canvas-3d.md` 完成；WebView 落地页与 Widget 的 `<Canvas type="webgl">` 首帧常驻，不在 loading / 数据 / 错误态分支内；Lynx 落地页按本轮入口完成 Canvas 配置、节点查询与绘制；兴趣卡 Canvas 未绑定 touch / pointer 事件；真实模型与纹理由用户提供，没有生成或伪造资源。
- 兴趣卡落地页与兴趣卡主题/调性按 `DESIGN.md` 一致；跳转路径存在于本次落地页工程。
- 可运行产物中的可操作控件均有实际行为和可见反馈；操作、状态、数据与结果前后一致；原型交付符合用户明确表达的模式。
- 本轮首次产出实际内容或明确补齐/修改资料时，已读取基础信息；需写入时，已用非空 `MicroAppInfo` 增量保存，并以同 AppID 回读逐项确认本次写入字段，无待写字段才跳过 save。空参、仅生成图标、代码校验或 `done` 成功都不算资料保存成功。本次待写的搜索别名/搜索标签已逐项按 `^[\u4e00-\u9fff]{2,10}$` 自检（细则见 `microapp.md`）。仅讨论需求或只续改业务且资料已确认齐全时，不因本检查重复读写资料；隐私协议按本轮生产或 JSAPI 规则处理，单纯补资料不触发额外隐私配置。
- 非纯文案替换已执行或说明未执行的 `pnpm verify`。复杂需求还需按封闭域状态门禁执行，若 verify 报告开放域 `server/src` 调用封闭域高敏 OpenAPI，或前端静态请求在所选服务域缺少路由，必须修正后再交付，不得把失败降级为告警；跳过条件见编排 prompt。

## 环境变量

- `APP_ID`：落地页 / 小程序身份 AppID；涉及 `app.config.ts`、开放平台身份时优先复用。
- OpenCard 前端直接使用构建注入的全局常量 `APP_ID`，模板已引入其类型；用法与异常定位见 [OpenCard API](references/opencard/api.md#app_id)。
- 前端优先复用已有环境变量及构建配置注入的常量；不得仅为改名或访问方便创建派生变量，也不得读取未被构建配置明确映射的 `process.env.*`。确需新增时，先确认来源，并闭环配置构建注入、类型声明和代码消费。
- 服务端 `CLOUD_ENV` / `APP_ENV` 的用途、优先级及未知值处理统一见 [运行环境与识别](references/common/runtime-environments.md)；前端不直接读取这两个服务端变量。OpenAPI 保持现有 SDK 云 / 非云调用链。
- `APP_ID_SECRET`：AppID 秘钥，用于身份或用户授权凭证。
- `OPEN_CARD_ID`：兴趣卡外壳 `CardAppID` 取值来源。
