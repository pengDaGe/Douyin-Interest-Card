# 兴趣卡（opencard）生成规范

本 reference 承接**兴趣卡**场景的具体路径、安装入口、执行命令、源码范围、样式策略和校验要求。技术实现挂载在 `card-app` 工作区下的 **`opencard/` 子应用**。

**产品映射**：

| 产品术语 | 内部实现 |
| --- | --- |
| **兴趣卡** | `opencard/` 子应用 + 根目录 `feed/feed-card.json` |
| **兴趣卡落地页** | `/workspace/project/card-app` 主应用（见 `microapp.md`） |

**路由硬约束**：本产品线默认即为兴趣卡；命中兴趣卡 / 历史同义（兴趣卡、`opencard`、开放卡片、小花卡等）时，**必须**以本文件为唯一入口继续执行；**禁止**在主应用 `src/` 实现卡片 UI；**禁止**在未安装 `opencard/` 前编写卡片 UI。根 `SKILL.md` 识别场景后一律以本文件为准。

兴趣卡是宿主信息流卡片中由 `opencard` 负责自定义渲染的 widget 区域，必须保留 `feed/feed-card.json`。有业务服务时提供 `ALL /api/dy_card/data`；整个项目无业务服务时按 [服务端产物](../common/server-artifacts.md) 使用随包数据。

## 服务域优先规则

在初始化、写 `feed/feed-card.json`、实现 CardData 或新增卡片接口前，先按 `${SKILL_DIR}/references/common/server-requirements.md` 核对需求、能力详情和全项目依赖，形成服务端必要性结论。确认无需业务服务时按 `server-artifacts.md` 使用 `none`；仍需服务时再读 `${CAPABILITY_SKILL_DIR}/references/common/openapi/guide.md` 和 `${SKILL_DIR}/references/common/private-data-intent-routing.md`，确定卡片服务域及冲突处理。原子详情要求的公共规则仍须读取，未知时保留现状：

- 开放域兴趣卡：CardData 和 `/api/dy_card/data` 在 `server/`。
- 封闭域兴趣卡：CardData 和 `/api/dy_card/data` 在 `closed-domain-server/`，并继续读取 `closed-domain-card.md`。
- 两种服务域都按 [Feed Schema 选择规则](feed-card-shell.md#选择-feed-schema)读取项目实际使用的 Schema。
- 同一张兴趣卡不得同时使用两个服务域；`config/card-routing.json`、`cardData.routes`、实际接口目录与最终构建产物中的 `isClosedDomain` 必须一致。
- 封闭域服务读取 DB 时，必须先读取 `${SKILL_DIR}/references/common/closed-domain-readonly-db.md`，按 `DATABASE_TYPE` 选择只读入口：`mysql` 使用 `queryClosedDomainReadOnly()` 及其环境分流；`cloud_database` 按该规则引用的云数据库规范使用封闭域 SDK 和对应 ticket，不使用 MySQL helper 或 SQL 代理。封闭域禁止写库、迁库或执行 seed。

不要让用户选择卡型或模板，也不要把 OAuth 授权误判为封闭域。封闭域 OpenAPI 不再增加 Agent 侧使用确认：首次接入和后续新增能力均不调用 `ask_user_question` 询问是否允许使用，不等待或生成项目级 `accepted` 结果；按当前 OpenAPI 原子详情 的服务域与接口要求直接实现。OpenCard 不支持用户授权；封闭域已支持的接口按原子详情透传平台委托令牌。

**固定 widget**：`opencard` 只渲染宿主兴趣卡里的自定义区，是固定宽高的嵌入式组件，不是可纵向滚动页面。内容超出时减项/重组，不要加高页面或开纵向滚动。

**SAR 卡内游戏/简化试玩**：仅当本轮 query 明确要求用 SAR 引擎或 SAR 制作或修改游戏时，才按 `${SKILL_DIR}/references/sar/sargame.md` 完成游戏接入；卡片公共容器、API、样式与服务域约束仍适用。

**视觉/布局/CSS 效果**：以目标工程 `DESIGN.md` 为准（含布局硬约束：无重叠 / 无裁边）。Layout / Component 仍是参考，不是固定模板；命中时按 DESIGN.md 路径实际读取 `example.tsx` / `example.css`，再结合当前业务适配。本文件只约束如何用 Taro/Lynx **实现**该设计。

- 禁止 CSS `@media`（Lynx 中不生效，见 `rendering.md`）。
- 禁止纵向滚动、`overflow-y: auto/scroll` 承接溢出。
- 模板已有 `app.css` / `index.css` 壳层必须保留。修改前读取完整文件，优先局部替换或追加业务规则；确需全量重写时，以完整当前内容为基础，并在写后核对 `.widget-root`、`.widget-body`、FMP 及 Header / Footer 同级关系仍完整。

**交互硬约束**：`opencard` 的滚动与手势能力分为以下四类，互相独立。本段维护 Card 的场景限制；实现与验证判据复用 [Lynx 共享规则的滚动小节](../lynx/shared-rules.md#滚动实现与验证)，涉及其他能力时按需读取并遵循共享规则的对应小节。其他 reference 补充事件、CSS、组件写法；不从主应用规则引入 Card 白名单外能力。

- **纵向滚动（禁止）**：固定 widget 没有纵向滚动。禁止 `scrollY`、`overflow-y: auto` / `scroll`、`ScrollView` 等白名单外纵向滚动组件，以及依赖浏览器纵向自然溢出后滚动查看。内容超出固定区域时，用减项、摘要化、状态切换、区域重组解决，不用滚动承接。
- **横向滚动（受限允许）**：仅用于明确的横向信息带（标签、卡片带等），必须固定高度、数量可控；不能承接纵向内容溢出，也不能与纵向滚动组合。横向逐项翻页或吸附选择使用白名单内的 `Swiper`，设置可用视口尺寸并检查首末项可达。当前白名单没有横向自由滚动容器；需要连续自由滑动时说明能力限制，按需求选择静态展示、分页或状态切换。
- **业务层 move 手势（禁止）**：禁止在业务层处理连续 move 阶段来模拟滑动、拖拽、跟手移动，包括 `onTouchMove` / `onMouseMove` / `onPointerMove` / `onDrag*` / `onPan*` / `onSwipe*`，以及在 `window` / `document` / `globalThis` / `Taro.eventCenter` 上注册的全局 move 监听。
- **离散交互与组件自身能力（允许）**：`onClick` / `onTap` / `onTouchStart` / `onTouchEnd` / `onTouchCancel` 可用于点击、按压态、聚焦态和局部状态切换；`components.md` 白名单内的 `Swiper`（横向轮播）、`Slider`（数值选择）使用组件自身交互能力即可，不需要也不允许在业务层补写 move 手势。

**SAR 兴趣卡输入与恢复**：SAR 卡内游戏支持点击和长按；按下/抬起/取消由当前宿主允许的事件接入，持续动作由游戏现有帧循环处理，不增加 move、拖拽或多指手势。hide/暂停/销毁清除按住状态，show 不续上旧手势。普通 hide/show 保留原对局与画布，仅恢复隐藏前正在运行的游戏；用户已暂停、就绪或结算保持原状态。宿主真实回收资源时按版本校验的玩法记录恢复同一局，不在 show 中默认重开。具体 SAR 宿主接线按当前加载的 `douyin-interest-card-generate` 的 SAR 卡内接入与生命周期说明执行。

事件写法读取 `${SKILL_DIR}/references/opencard/taro-dsl.md`；滚动/手势相关 CSS 读取 `${SKILL_DIR}/references/opencard/rendering.md`；组件白名单与 `Canvas` 边界读取 `${SKILL_DIR}/references/opencard/components.md`。

**点击坐标硬约束**：所有点击事件涉及坐标位置读取或计算时，先读 `${SKILL_DIR}/references/opencard/coordinates.md`。原始组件事件以该文件为准，公共 Canvas 2D 第 7 节的坐标模板不适用；Three.js 拾取回调按该文件中的 Three.js 指引处理。

**组件硬约束**：`opencard` 业务代码只从 `@tarojs/components` 导入白名单组件。组件白名单、不支持属性、图片资源限制与 `Canvas` 页面配置统一读取 `${SKILL_DIR}/references/opencard/components.md`，不要在其他 reference 中复制维护。

**SDK 依赖约定**：API 从 `@tarojs/taro` 导入。补丁实现和编译工具链由 SDK 一起交付；不要在 OpenCard 的 package.json 中添加独立 `@tarojs/*` 补丁依赖、`file:patches/tarojs-*.tgz` 或 Taro overrides。沿用模板的 CLI 构建与 SDK 配置入口，不直接执行项目级 `taro build`。此约定不改变普通小程序的 Taro 依赖。

**API 硬约束**：`opencard` 业务代码只使用 OpenCard manifest 内的 Taro 运行时 API。root `Taro.xxx` 只允许共享 helper、生命周期 Hook 和 `useCardTaro`；`request` / storage / system / media / location / context 等实例能力（`CARD_INSTANCE_TARO_KEYS`）必须通过 `useCardTaro` 获取，绝不上 root，普通业务不从 `Taro.getCurrentInstance().tt` 读取，所有代码禁止全局 `tt`；平台适配的限定例外见 `api.md`。`useLaunch` 不支持。API 白名单分层、`useCardTaro` 使用方式与时序与禁用 API 统一读取 `${CAPABILITY_SKILL_DIR}/references/opencard/runtime.md`，不要在其他 reference 中复制维护。

页面存在实际小程序跳转时，另读取 `${SKILL_DIR}/references/opencard/api.md` 的“小程序跳转预加载”章节；无跳转不生成 `preloadMiniApp`。生成或修改卡片首屏时，独立按 `${SKILL_DIR}/references/common/first-screen.md` 判断 Actual TTI，卡片配置不写 `preloadDataList`。

## 触发识别

用户 query 包含以下任一信号时，进入本 reference（本产品线**默认全部进入**，无需再问卡片类型）：

- 兴趣卡、兴趣卡落地页
- 兴趣卡 / Feed 卡 / 用户异形卡（历史同义，映射为兴趣卡）
- query 同时包含「自定义」+「feed」+「卡」
- `opencard`、`open card`、`open-card`、开放卡片、抖音开放卡片、小花、小花卡

**禁止**向用户弹 Feed 卡类型选择；一律按兴趣卡（`opencard/`）实现。

先按本文件确定子应用目录和命令，并完成 `server-requirements.md` 的必要性判断。涉及业务服务端时读取 `${SKILL_DIR}/references/common/card-data-model.md`（CardDataModel / `/api/dy_card/data`）与 `${SKILL_DIR}/references/common/fullstack.md`；无需业务服务时按 `server-artifacts.md` 使用随包或前端 SDK 数据。两种分支均保留根工作区 `feed/feed-card.json` 与默认接口骨架，不因业务内容本身新增服务端接口。涉及页面、组件或 TSX 输出时，读取 `${SKILL_DIR}/references/opencard/taro-dsl.md`；涉及组件导入、组件属性、图片资源或 `Canvas` 时，读取 `${SKILL_DIR}/references/opencard/components.md`；涉及 `@tarojs/taro` API、`useCardTaro` 或实例能力时，读取 `${CAPABILITY_SKILL_DIR}/references/opencard/runtime.md`。视觉/布局/CSS 效果以目标工程 `DESIGN.md` 为准；Lynx 属性能力再读取 `${SKILL_DIR}/references/opencard/rendering.md`。

## 读取顺序

工程 `cardType=post` 时，先读取 `${SKILL_DIR}/references/common/post-card-differences.md`。

1. 先读本文件，确认兴趣卡的目录、命令、源码边界和场景专属约束。
2. 若涉及服务端接口，读取 `${SKILL_DIR}/references/common/card-data-model.md`，按 CardDataModel SOP 设计 `types.ts` 与 `/api/dy_card/data`。
3. 再读 `${SKILL_DIR}/references/common/fullstack.md`，复用服务端、工具调用、网络请求、Taro 基础和校验公共规则。
4. 只要要生成、迁移、审查兴趣卡页面 / 组件 / TSX 输出，就继续读 `${SKILL_DIR}/references/opencard/taro-dsl.md`。
5. 只要要生成、迁移、审查组件导入、组件属性、图片资源或 `Canvas`，就继续读 `${SKILL_DIR}/references/opencard/components.md`。
6. 只要要生成、迁移、审查 `@tarojs/taro` 运行时 API、`useCardTaro` 或实例能力（network / storage / system / media / location / context 等），就继续读 `${CAPABILITY_SKILL_DIR}/references/opencard/runtime.md`。
7. 视觉/布局/CSS 效果读目标工程 `DESIGN.md`（douyin-interest-card-design 产出；包含选中 Layout / Component 参考、Taro 参考路径及适配方案）。写 CSS 前读 `${SKILL_DIR}/references/opencard/rendering.md`（Lynx 能力表，不是视觉规范）。

兴趣卡的场景专属规则优先级高于 common fullstack。common fullstack 中关于 TailwindCSS 优先的描述不适用于兴趣卡（`opencard/`）。

## Reference 优先级

兴趣卡场景存在多层约束时，按以下顺序处理冲突：

| 优先级 | Reference | 职责 | 冲突处理 |
| --- | --- | --- | --- |
| P0 | 本文件 | 目录、命令、源码边界、是否允许写 `server/` 或主应用 | 任何 reference 都不能越过本文件扩大写入范围；服务端必要性统一由 `server-requirements.md` 判定，需要服务时在选定域建设真实接口 |
| P0.5 | `${SKILL_DIR}/references/common/card-data-model.md` | CardDataModel、TS 类型定义、dy_card/data、读写分离 | 有业务服务时取数走 dy_card/data；mutation 不得返回 UI 字段 |
| P1 | `${SKILL_DIR}/references/opencard/taro-dsl.md` | Taro DSL / TSX 输出形态、节点选择、事件与条件渲染 | TSX 输出必须先满足 DSL 规范；不能为了样式或渲染便利改写成 HTML / 原生 SVG 标签 / 非 Taro 节点 |
| P1.5 | `${SKILL_DIR}/references/opencard/components.md` | Taro 组件白名单、组件属性边界、图片资源与 `Canvas` 差异 | 组件导入、禁用属性、图片资源限制和 Canvas 页面配置以 `components.md` 为准 |
| P1.6 | `${CAPABILITY_SKILL_DIR}/references/opencard/runtime.md` | Taro 运行时 API 白名单分层、`useCardTaro` 时序、禁用 API | 运行时 API、`useCardTaro` 与实例能力以 `runtime.md` 为准；不在其他 reference 复制 API 表 |
| P2 | `${SKILL_DIR}/references/opencard/rendering.md` | Lynx CSS **能力表**（属性是否可用）；机械禁写由 `pnpm lint` 执行 | 只过滤 CSS 写法；视觉值以 `DESIGN.md` 为准；不能反向覆盖 P1 |
| P3 | `${SKILL_DIR}/references/common/fullstack.md` | 网络请求、工具调用、通用 Taro、业务数据、服务端、数据库、LLM、OpenAPI、UI/UX 与校验规则 | 作为公共兜底；遇到兴趣卡专属规则时让位 |
| P4 | 业务专项 reference | 业务数据、文案、接口语义、领域模板 | 只能约束业务内容，不能降低 P0-P3 的平台规则 |

如果 P1 / P1.5 / P2 同时命中，先决定 TSX 节点结构、组件导入和 class 边界，再写 CSS；如果 CSS 需要额外节点承载样式，必须仍使用 Taro DSL 允许的真实节点和 `components.md` 白名单组件。

## 项目关系

兴趣卡不是独立复制一套根模板，而是挂载在 `card-app` 工作区下的独立 Taro 子应用；子应用目录名为 `opencard/`：

```text
/workspace/project/card-app/
├── src/                 # 兴趣卡落地页主应用，兴趣卡 UI 默认不写这里
├── server/              # 开放域服务端；开放域时承载 card-data module（dy_card/data）
├── closed-domain-server/ # 封闭域服务端；封闭域时承载 card-data module（dy_card/data）
├── config/card-routing.json # 兴趣卡接口服务域与路由的唯一配置
├── opencard/            # 兴趣卡子应用（目录名固定 opencard）
│   ├── card-data/       # CardDataModel：types.ts
│   ├── config/
│   ├── src/
│   │   ├── services/    # resolveCardData() / fetchCardData() 等读封装
│   │   ├── network.ts   # 网络收敛层
│   │   ├── components/
│   │   ├── pages/
│   │   ├── app.css          # 应用级全局样式（opencard 无 app.ts）
│   │   ├── app.config.ts    # 应用级配置（pages、renderType 等）
│   ├── package.json
│   └── tsconfig.json
└── package.json
```

## 路径与范围

| 项目 | 路径 |
| --- | --- |
| 工作区根目录 | `/workspace/project/card-app` |
| 兴趣卡子应用 | `/workspace/project/card-app/opencard` |
| 兴趣卡业务源码 | `/workspace/project/card-app/opencard/src` |
| 兴趣卡页面 | `/workspace/project/card-app/opencard/src/pages` |
| 兴趣卡组件 | `/workspace/project/card-app/opencard/src/components` |
| 兴趣卡构建配置 | `/workspace/project/card-app/opencard/config` |
| 卡片服务端 | 按 `cardData.serviceDomain` 选择 `/workspace/project/card-app/server` 或 `/workspace/project/card-app/closed-domain-server` |
| 封闭域服务端 | `/workspace/project/card-app/closed-domain-server` |
| CardData 数据规范 | `/workspace/project/card-app/opencard/card-data/`（SSOT；作为 opencard 内部源码直接引用，不作为包或依赖） |
| 读封装 | `/workspace/project/card-app/opencard/src/services/card-data.ts` |
| 片段模板 | `${SKILL_DIR}/templates/fragments/opencard` |

纯 UI 和本地数据在 `opencard/` 实现；有服务端依赖时在 `private-data-intent-routing.md` 判定的域实现接口，按 `server-artifacts.md` 明确两域产物。根目录保留 `feed/feed-card.json`，取数走随包数据或选定域的 `ALL /api/dy_card/data`，统一按 `card-data-model.md` 建模。开发和接口验收读 `fullstack.md`，兴趣卡视觉以 `DESIGN.md` 为准，Lynx CSS 能力读 `rendering.md`。
兴趣卡默认是单页卡片体验，没有落地页主应用的页面跳转和 TabBar。不要在兴趣卡中生成 `Taro.navigateTo` / `redirectTo` / `reLaunch` / `switchTab`，不要配置 `tabBar`，不要运行 TabBar PNG 生成工具。多步骤交互应在当前页面内用状态切换、条件渲染、弹层或局部组件完成。

## 数据来源判定


兴趣卡页面生成前先完成 `server-requirements.md` 的全项目必要性判断。本节约束判定后的实现，不因页面含有业务内容就要求建设服务端。

| 数据诉求 | 是否可前端本地实现 | 规则 |
| --- | --- | --- |
| 真实随包内容、固定题库与选项、本地计分及交互 | 可以 | 使用 `opencard/card-data/` 的真实内容与前端状态，无需用户额外声明 demo；全项目无业务服务时按 `server-artifacts.md` 声明 `none` |
| 满足公开 SDK、资源和权限条件的前端云数据库读写 | 可以 | 按 `cloud-database.md` 完成真实读写与权限验收；仍审视落地页、任务等其他服务端职责 |
| 运行时生成、服务端 OpenAPI、密钥、可信计算、代理、任务或回调等实际服务端职责 | 按必要性结论 | 在 `cardData.serviceDomain` 对应的 `server/` 或 `closed-domain-server/` 建设真实接口，再由兴趣卡前端消费 |

- 题目、列表、步骤或报告的名称不决定执行位置；固定真实内容与本地计算可以随包，实时生成或远端结果不得用数组、随机函数或模板池冒充。
- Loading / Empty / Error 只表达状态；mock 仅用于用户明确要求且明确标注的 static/demo 模式，不替代真实接口结果。
- 业务数据接口必须遵循 `${SKILL_DIR}/references/common/fullstack.md`：独立业务模块、`@Controller('api')`、HTTP 200、数据库/LLM/OpenAPI 预检、接口验收和前后端接口一致性校验。
- 兴趣卡若缺少网络收敛层，使用模板 `opencard/src/network.ts`，再调用 `/api/...` 相对路径；不要硬编码 `localhost` 或完整域名。

## 初始化与补装

新项目初始化必须直接带上兴趣卡子应用：

同时生成主应用落地页时，用已选页面 Skill 的初始化命令，保留本节的 OpenCard、服务域参数，并显式传入所选 renderer。

```bash
bash "${SKILL_DIR}/init.sh" /workspace/project/card-app --with opencard --opencard-service-domain <open|closed|none>
```

已有 `card-app` 项目先按 `legacy-project-compatibility.md` 检查；缺少兴趣卡子应用且兼容当前模板时，才执行补装脚本（安装独立 pnpm 项目 `opencard/` 和随包数据目录，并为现有两域服务补齐缺失的默认 CardDataModule；默认接口返回 `__noServer`，对应类型随模块独立发布）：

```bash
bash "${SKILL_DIR}/scripts/install-opencard.sh" /workspace/project/card-app --service-domain <open|closed|none>
```

命令中的参数必须替换为需求和路由判定的实际值；`none` 只用于整个项目无业务服务。已有域切换按 routing reference：无冲突首次开启直接迁移，取消冲突能力或关闭账号数据能力时先经 `ask_user_question` 确认。已有工程按 `server-artifacts.md` 由 Agent 局部同步解析器、数据源、真实业务、必要入口和实际 CLI 依赖，再声明配置、重启验收；保留默认接口、UI 与身份，不要求重新安装。单独 `--force` 仅用于兼容模板且用户明确要求重建卡片的场景，不能作为历史工程升级手段：

```bash
bash "${SKILL_DIR}/scripts/install-opencard.sh" /workspace/project/card-app --service-domain <open|closed> --force
```

切到 `none` 时清理已不用的真实业务、任务及初始化，将默认 CardData 实现恢复为 `__noServer`，保留默认接口与模块注册。跨域时迁移真实业务和鉴权，安装脚本不搬迁模块。

当前脚本要求目标项目来自已支持 opencard 的最新模板：根 `package.json` 需要包含通用 `dev`、`build`、`lint` 脚本。若脚本拒绝旧模板，保留业务代码，按 `${SKILL_DIR}/references/common/legacy-project-compatibility.md` 检查并说明局部升级计划；证据或合并边界不明确时停止，不建议重新初始化。

## 执行命令

在 `/workspace/project/card-app` 根目录执行：

```bash
pnpm dev
pnpm verify
```

根命令会在检测到 `opencard/` 时显式编排 `pnpm --dir opencard ...`：兴趣卡子应用存在且提供对应脚本时，会额外启动/构建/检查该子应用，不存在时自动跳过。`opencard/` 不是根 pnpm workspace package，也不包含自己的 `pnpm-workspace.yaml`。

安装兴趣卡子应用依赖时，必须忽略上层 workspace：

```bash
pnpm --dir opencard install --ignore-workspace
```

只针对兴趣卡子应用时，可执行：

```bash
pnpm --dir opencard run dev
pnpm --dir opencard run build
pnpm --dir opencard run lint
```

默认端口：

| 服务 | 端口 |
| --- | --- |
| 兴趣卡落地页预览 | `10086` |
| 兴趣卡预览 | `10087` |
| 服务端 | `3000` |

### 本地预览注意

- `opencard/config/index.ts` 必须继续通过 SDK config builder 注入 `PROJECT_DOMAIN`；`fetchCardData()` / `resolveCardData()` 须通过 `Network.request` 发起请求，禁止直接使用 `taro.request`。
- `opencard/config/index.ts` 是 SDK config builder 的薄入口；**禁止**为此修改 `createOpenCardTaroConfig` 调用或 SDK 推导的 `aioServerPath`、proxy、`rewrite`。预览下出现 `.../aio_server/{conversationId}/api/api/...` 属于代理前缀与服务端 `/api/...` 路由的正常拼接，规则见 `${SKILL_DIR}/references/common/fullstack.md`「SDK 构建配置与开发代理」「预览完整 URL 语义」。
- 读封装放在 `opencard/src/services/`（**不要**用 `src/api/`，避免与 dev `/api` proxy 路径冲突）；页面 import 用 `@/services/card-data`。

## 代码生成规则

- 兴趣卡**必须**同时满足两层约束：
  - **兴趣卡外壳规范**：保留并读取 `feed/feed-card.json`，在 `cardData.serviceDomain` 对应服务域实现正式接口 `ALL /api/dy_card/data`（基础 CardData 的统一入口，B/C 端预览与线上一致）；需要及时更新的字段按 `card-data-model.md`「分发接口与实时取数」调用同一服务域的独立查询接口。
  - **opencard 渲染规范**：`opencard/` 子应用负责 widget 区域自定义渲染；卡片运行时数据按 `${SKILL_DIR}/references/common/card-data-model.md` 完成 CardDataModel（`opencard/card-data/types.ts`），经 `resolveCardData()` 消费（**stateData → userInitialData → network**）。
- 不要把 `opencard` 当成替代整张兴趣卡 schema 的独立产物，也不要用模板示例路由替代正式 `dy_card/data`。
  - 这条接口是 B 端预览、C 端扫码预览以及线上环境获取兴趣卡数据的统一入口，不能省略，也不能用模板示例路由替代。
  - 先按 `${SKILL_DIR}/references/common/card-data-model.md` 完成 CardDataModel，再分别实现 server 与 `opencard/` 前端。
  - 接口入参按业务 controller 约定：优先从 Header 提取 `x-tt-openid`。封闭域 OpenAPI 在服务端从入口请求读取 `x-dy-delegatetoken`，通过 `CallOptions.delegateToken` 传入 SDK；开放域按命中原子详情的应用调用凭证要求接入。
  - 卡片基础渲染必须走 `opencard/src/services/card-data.ts` 的 `resolveCardData()`（优先 onLoad 的 stateData / userInitialData，network 兜底 `fetchCardData()`）；独立查询取得的实时字段只更新对应区块，不阻塞基础渲染。投票/提交/保存等写操作走独立 mutation API，mutation **不得**返回 UI 渲染字段。需要跨销毁恢复本地交互进度时，读取 `card-data-model.md` 的「本地交互进度持久化」，通过 `useCardTaro` 注入实例的 storage API 在交互时保存、初始化时恢复；不要生成 SDK 未公开的 `onSaveState` / `useSaveState`。
- **禁止**在 `opencard/src/` 下创建 `app.ts`、`app.tsx`、`app.js`、`app.jsx` 或从主应用模板复制 `App` 根组件。opencard 不支持 Taro App 入口；应用级只允许 `app.config.ts`（路由、`renderType`）与 `app.css`（全局样式）。当前也不支持 `useLaunch`，不要从 `@tarojs/taro` 导入或调用它；初始化逻辑写在 `opencard/src/pages/index/index.tsx`，通过 `useLoad`、`useCardTaro` 和 `tryBootstrapCardData()` 协调完成。运行时 API 白名单与 `useCardTaro` 时序详见 `${CAPABILITY_SKILL_DIR}/references/opencard/runtime.md`。
- 页面入口固定优先放在 `opencard/src/pages/index/index.tsx`；默认不要新增多页面、页面跳转或 TabBar。
- 生成或修改首屏 screen 时，必须按 `${SKILL_DIR}/references/opencard/taro-dsl.md` 完成 Actual FMP 标注。
- 滚动/手势按文首「交互硬约束」。不要把长页面/详情页/教程页直接迁进 `opencard`。
- 写视觉 CSS 前必须有目标工程 `DESIGN.md`（没有则先走 douyin-interest-card-design）。读取选中的 Layout / Component 参考和适配方案，确定各状态的信息组织、Header / Footer 决策和互动反馈；视觉值以 `DESIGN.md` 为准。
- 按 `DESIGN.md` 映射 `fixed/adaptive/optional`。`.widget-header`（可选）、`.widget-body`、`.widget-footer`（可选）直属 `.widget-root` 且互为同级；Body 承接余高并直接挂 FMP。Header 仅放外壳未展示且理解当前卡内状态确实需要的进度、时间、阶段、状态或说明，不重复业务标题。Footer 用于贴底的真实卡内动作；进入落地页默认由宿主入口承担，只有用户明确要求或 `DESIGN.md` 记录已确认玩法需要特定卡内入口时，才实现到实际存在页面的真实跳转。无内容的 Header / Footer 不渲染，选择本身无需再套确认按钮。
- 离散选择通过 state class（如 `.is-selected`）提供可见反馈，底部操作不遮挡主内容。图片/图表建立完整尺寸链路并随可用空间伸缩。Question 与 Option 不能同时 adaptive。短文字允许在 Body 内自然留白，不为了填高造内容。空间不足按设计删减或分页。
- 根节点必须是 `View`，显式 `width/height: 100%` + `box-sizing: border-box` 承接宿主区域。禁止根上再加页面级 padding/margin、`100vh`、安全区。**底板**按 `DESIGN.md` 写在根 class：必须有 `--widget-bg`、1px 边框、**`border-radius: 12px`（四角都圆）**；`overflow: hidden` 只裁底板自身圆角。禁止 `background: transparent`、禁止直角底板。Loading/Empty 同样落在底板上，不要让文字直接浮在 `CardBackgroundUrl` 上。底板由 `pnpm --dir opencard run lint` 的 widget-shell 校验 覆盖，不要手工 grep。
- 核心标题、主阅读、选项和主操作按 `DESIGN.md` 完整可读；Body 承接余高，图片/图表伸缩，短文字允许自然留白。可选 Header / Footer 不渲染时，其占位和间距也随之消失；内容区按实际渲染的节点重新排布。不增加空占位 View，不要求正文或主视觉填满 Body，不用绝对定位覆盖正文。有 Footer 时由同级 Body 承接余高，Footer 保持自然高度。空间不足按 `DESIGN.md` 减 optional / 翻页，不缩核心文字。含 `Text` 的业务隐藏父级必须 `display: none; overflow: hidden`（Lynx，见 `rendering.md`）。
- 仅在用户未指定答题流程且采用卡内作答时，答对后短暂反馈（约 300–500ms）并自动下一题，答错停留解析后由用户继续；指定点击跳转时按原触发点实现，不改成作答或另设按钮。解析内推进按钮使用当前主题的主操作色和高对比文字，不照搬参考示例的固定颜色。
- 落实 `DESIGN.md` 布局硬约束：同屏一个主内容块、翻页只渲染当前页；双列 `flex: 1 1 0` + `min-width: 0` + `box-sizing: border-box`，右侧圆角完整可见。
- 兴趣卡组件优先放在 `opencard/src/components/`，不要复用主应用 `src/components/`，除非项目已经有明确的共享 alias 或用户要求抽公共包。
- 兴趣卡使用独立 `package.json` 维护依赖，核心 Taro/React/TypeScript 版本要与根模板对齐。
- 前端仍使用 Taro 标准组件与 React Hooks；具体 TSX / DSL 输出形态遵循 `${SKILL_DIR}/references/opencard/taro-dsl.md`，不要写浏览器 HTML 标签。
- 兴趣卡不使用 TailwindCSS。不要生成 Tailwind utility class，不要引入或依赖 `weapp-tailwindcss`，也不要把 common fullstack 的 Tailwind 优先规则套到兴趣卡。
- 兴趣卡静态样式只通过 CSS 文件编写：应用级变量放在 `opencard/src/app.css`；壳层已在页面 `index.css`（`widget.md` 壳层）。生成时保留壳层 class，用局部编辑追加或修改业务样式，不用读取片段全量覆盖文件；页面增量样式局部写入 `index.css`，选中 Taro 组件的 CSS 保持同目录并由组件 import。不要新建 `layout.css`，不要把 Layout / Component 示例预置进模板。组件样式放在组件同目录 CSS。
- **`:root` 硬约束（全项目仅 `opencard/src/app.css` 可用）**：只有 `opencard/src/app.css` 允许 `:root`；页面/组件 CSS、`base.css`、`:root` 组合选择器（如 `:root, page`）、at-rule 内的 `:root` 一律禁止，由 `pnpm --dir opencard run lint` 拦截，不要手工 grep。需要变量时：应用级上移 `app.css`；局部变量写在该页面/组件 class 上（如 `.custom-feed-card { --gap: 0.5rem }`）；主题用 `app.css` 的 `.dark`。
- TSX 中使用语义化 `className` 连接 CSS class；`className` 只写稳定业务类名，不写 `px-*`、`flex`、`text-*`、`rounded-*` 等 Tailwind 类。
- 样式编写只通过 CSS 文件完成；运行时动态值优先用 CSS 变量或状态 class 表达。内联 `style` 只允许承接无法静态化的 Taro/Lynx 兼容补丁或 JS 几何计算结果，且不得承接静态布局、颜色、字号、圆角、阴影、动画。
- 导航、页面跳转、TabBar 等平台差异，遵循 `${SKILL_DIR}/references/common/fullstack.md` 和本项目真实配置；落地页主应用的页面跳转、TabBar、纵向滚动容器、拖拽滑动和 Canvas move 交互规则不适用于兴趣卡。
- 组件白名单、不支持属性、图片资源限制、图片组件边界与 `Canvas` 页面配置读取 `${SKILL_DIR}/references/opencard/components.md`。
- 页面存在业务数据流时，按 `server-requirements.md` 的必要性结论实现：需业务服务时先按 `card-data-model.md` 完成 CardDataModel 与 `/api/dy_card/data`；无需业务服务时按 `server-artifacts.md` 使用随包或前端 SDK 数据与 `none`。不以 mock 替代真实数据。
- 需要服务端能力时，接口、数据库、LLM、OpenAPI 的模块化实现与验收流程读取 `${SKILL_DIR}/references/common/fullstack.md`。

## 渲染与 CSS 兼容

- `opencard/src/app.config.ts` 必须保留 `renderType: 'lynx'`；页面级 `*.config.ts` 不要重复配置。
- 视觉值（颜色、间距）以 `DESIGN.md` 为准。`${SKILL_DIR}/references/opencard/rendering.md` 负责 Lynx CSS 能力、布局约束与预览/真机差异排查；排查真机样式问题前必读。
- 按设计稿实现前，确认模拟器和真机中的实际 Widget 容器宽高。按该区域分配根容器、内容区和操作区，并在相同内容状态下核对文字换行、边缘、点击范围及末项；尺寸取目标设计与容器可用空间，不套用全屏页面尺寸。
- `DESIGN.md` 指定的 `example.css` 是视觉参考，不是免审查的成品。实现前先按 `rendering.md` 检查 CSS 能力，只采用适合当前内容的规则，并按 `DESIGN.md` 适配颜色、尺寸、间距和状态。机械禁写交给 lint，不要手工 grep。
- 布局必须显式写 flex/尺寸，不要依赖 Web block、BFC、margin collapse。`Text` 不是 Flex/Grid 容器；固定高控件由外层 View Flex 居中。动画优先 `transform` / `opacity`。
- 同一行多个元素按区域对齐时，使用 [Lynx 共享实现规则](../lynx/shared-rules.md#布局与对齐) 的结构与样式。
- 涉及 `position: absolute` 元素的布局或内容时，按 [绝对定位与内容自适应](../lynx/shared-rules.md#绝对定位与内容自适应) 选择结构并验证。

## 校验要求

默认 SAR 流程在首次成功导出时一并写入 `sar-game/index.tsx` 和 `sar-card-wasm.json`。自有适配器工程可能已存在组件源码，仍需导出生成 WASM 清单。遇到 `[sar-wasm] SAR trial export pending` 时，按 [SAR 联合构建](../sar/sargame.md) 继续游戏生成与导出，再构建 OpenCard。导出失败时处理首个具体错误，保留 SDK 的 WASM 清单校验。

复杂需求：`pnpm verify`（流程见 `fullstack.md`，含 opencard 端口 10087）；简单需求见编排 prompt。阻塞时说明失败阶段与剩余风险。

业务结果验收按 `fullstack.md`「校验与交付」执行；lint / verify 只覆盖下列结构与运行检查，不代表业务交互已验证。

**实现规范**：

- 结构：`opencard/src/` 无 App 入口文件；`app.config.ts` 含 `renderType: 'lynx'`；页面级 `*.config.ts` 不重复 `renderType`。
- API：`useCardTaro` 时序与禁用 API 见 `api.md`；无 `useLaunch`、无页面跳转 / TabBar，普通业务实例 API 不从原始 tt 读取，SAR 必要缺失能力例外见 `api.md`；所有代码禁止全局 tt。
- DSL / 组件 / 渲染：见 `taro-dsl.md`、`components.md`、`rendering.md`。Lynx CSS 机械禁写和 eslint inline style 规则由 `pnpm --dir opencard run lint` 覆盖。
- 底板：页面根 `.widget-root` 半透明圆角面板由 `pnpm --dir opencard run lint` 的 widget-shell 校验覆盖（非 transparent、1px 边、四角 `12px`、无 `100vh`）。
- 视觉状态：长内容、Loading、Empty、Error 均无重叠、无裁边、无大块空白；核心可读，余高在 adaptive 内容。有 Footer 时 Header / Body / Footer 分区正确。
- 数据：涉及服务端时按 `card-data-model.md` 完成 CardDataModel、`/api/dy_card/data`、`resolveCardData()`。

### 生成组件的页面接入

构建脚本导出组件后，须确认已注册的目标卡片页面实际 import 并渲染该组件。仅在 `opencard/src/components/` 生成文件或 OpenCard build 成功，不能证明组件已进入页面依赖图；验收需覆盖实际页面构建引用。平台适配源码和卡端工具优先放在 `opencard/` 内，旧路径迁移保留项目自定义接线，不覆盖业务页面。
