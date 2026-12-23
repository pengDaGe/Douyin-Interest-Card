# MiniappOpenCard 小程序内嵌组件

本 reference 负责宿主或 OpenCard 页面使用 `MiniappOpenCard` 的统一 Taro API。卡片自身的页面、组件、样式和数据逻辑仍放在 `opencard/`，封闭域模式和高敏 OpenAPI 边界分别遵循 `closed-domain-card.md` 与 OpenAPI 原子详情；“宿主状态”一节只在主小程序实际渲染组件时适用。

当当前任务上下文标为 `variant=internal` 时，必须使用**内场 MiniappOpenCard 集成**：在决策与交付中明确写 `variant=internal` 和 `MiniappOpenCard`，并按本文件的宿主模板映射、`OPEN_CARD_ID` 与数据隔离规则实现。`variant` 是构建 / 编排上下文，不是组件 prop；组件应按上述模板映射接入，不要新增 `variant` 属性。

## 定位与前置条件

`miniapp-open-card` 是抖音小程序基础库提供的同层组件。客户端负责创建、更新和销毁卡片容器，并把加载或错误事件回传给宿主。宿主小程序从 Taro SDK 导入 `MiniappOpenCard`，由 SDK 内的 TT 平台补丁映射到原生标签；业务代码不得再封装原生标签、补写声明文件或直接调用底层插入、更新、移除 JSB。

主小程序自身的页面和默认 `server/` 始终属于公域承载，不能直接访问或展示封闭域高敏数据。需要在小程序中呈现私域结果时，必须把数据逻辑和 UI 放进封闭域 `opencard/`，由宿主实际渲染 `MiniappOpenCard`；不得通过普通宿主接口、`initData`、URL、`postMessage` 或自定义字段把私域结果转运到主小程序页面。卡片交互接口按实际卡片域进入 `closed-domain-server/`，不改变宿主其他普通接口的公域属性。

封闭域兴趣卡通过 `navigateToMiniProgram` 跳转，且目标落地页需要继续承载或展示同一张卡时，目标小程序页面必须实际渲染 `MiniappOpenCard`，其 `appId` 必须与 Feed 卡使用同一 `OPEN_CARD_ID`，`path` 必须对应真实存在的卡片页面。封闭域场景下内嵌卡可能过滤 URL query；不得依赖 query、`initData` 或宿主转发封闭域状态。只有已确认封闭域 Card，且需求明确要求在落地页内嵌卡中保留并恢复用户在 Feed 中已作出的选择状态时，才按 `${SKILL_DIR}/references/opencard/state-sync.md` 使用 SDK 状态交接；开放域跳转规则不变，也不因普通跳转自动增加内嵌卡或状态同步。

使用前必须满足：

1. 目标在宿主且承载当前工程的 OpenCard 时，项目必须存在 `opencard/`；不存在时按 `opencard.md` 使用 `--with opencard` 初始化或执行补装脚本。目标明确在 Card 时，继续读取 `opencard.md` 与 `components.md`。
2. `path` 必须对应被内嵌 OpenCard 中真实存在的页面；承载当前工程子应用时，以 `opencard/src/app.config.ts` 为准，模板默认入口为 `pages/index/index`。
3. 若卡片使用封闭域高敏 OpenAPI，已按 `closed-domain-card.md` 设置静态封闭域模式；组件属性、`initData`、URL 或消息都不能切换封闭域状态。
4. 用户明确要求内嵌，或封闭域结果及其派生 UI 需要在落地页呈现时，宿主必须渲染该组件；用户无需点名组件或另选承载方式。只在 Feed 卡中使用封闭域能力时，不要为了卡片发布而额外嵌入宿主页面。
5. 执行 `printf '%s' "$OPEN_CARD_ID"` 读取当前工程关联的 Card App ID；选择内嵌时结果必须非空。宿主模板会把该值注入前端全局常量 `OPEN_CARD_ID`，不得改用宿主 `APP_ID` / `TARO_APP_ID`，也不得臆造或保留未赋值的 `cardAppId` 占位变量。
6. 每个 `MiniappOpenCard` 都显式传入 `initData` 对象；没有初始化数据时写 `initData={{}}`，不得省略或传 `undefined`、`null`、数组、基础类型、`JSON.stringify(...)` / URL 编码字符串。对象只是业务初始化参数，不能携带封闭域数据。
7. 必须根据当前页面布局，为每个 `MiniappOpenCard` 提供最终明确且非零的高度；不要省略高度，也不要把某个固定尺寸当作通用值。可直接在组件 `style` 中设置由布局确定的高度；也可让直接父容器获得由布局确定的高度，再给组件设置 `className="h-full"`。只有父容器及其高度链确定时，`100%` / `h-full` 才能解析；仅给更外层容器设置高度不够，否则 iframe 可能高度为 `0`，卡片虽已加载但不可见。直接父容器同时使用 `flex-1` 和固定高度时尤其要检查实际组件与 iframe 尺寸：父容器可见不代表组件的 `100%` 高度有效；若高度为零，应调整父级 flex 布局或给组件明确高度。
   `min-h-0` 只允许收缩到零，`w-full` 只设置宽度，`flex-1` 只分配父级剩余空间；三者都不独立提供非零高度。禁止仅以 `min-h-0 w-full flex-1` 作为组件尺寸方案。有页头、操作栏时，按实际可用区域确定组件高度；高度参照未确定时不能只补 `h-full`。

宿主实际内嵌卡时，构建产物 `app.json` 必须包含 `isDependCard: true`。当前 SDK 的 `createMicroappTaroConfig` 自动检测组件并生成标记，不重复注册插件；历史自定义构建未消费该配置时，先检查构建链，必要时在宿主 `src/app.config.ts` 显式配置，再重新构建，不能只改产物。全局常量与配置类型通过现有类型入口中的 `/// <reference types="@open-dy/vibecoding-sdk-taro/types/taro" />` 引用 SDK 正式声明，不手写不完整的全局类型。依赖标记不建立平台关联。

## Feed 跳转到详情页的承接位置

- Feed 使用封闭域能力，且点击后需要在详情页继续展示卡片结果时，默认由宿主的 `detail` 页面渲染 `MiniappOpenCard` 承接；不建议把承接组件放在首页 `index`，首页保留原有导航、列表和普通业务。
- 用户明确要求在首页内嵌时，按该需求实现并继续遵守数据隔离规则；不要把详情页建议当成首页内嵌禁令，也不要为调整承接位置覆盖已有首页业务。
- **宿主详情页路径与卡内页面 `path` 是两套路由**：Feed 跳转的宿主路径（例如 `pages/detail/index`）必须在根 `src/app.config.ts` 中注册；`MiniappOpenCard.path` 则对应 `opencard/src/app.config.ts` 中的真实页面，仍可为 `pages/index/index`。不要因宿主使用 detail，就把卡内路径也改成一个不存在的 detail 页面。
- Feed 与内嵌卡需要不同视图时，可通过各自已注册的卡片页面入口，以固定的页面模式复用业务组件，并让 `MiniappOpenCard.path` 指向目标入口；这不要求卡内自行路由跳转。不依赖 `useLoad` 的 query、`initData.source` 或交接状态是否存在来区分封闭域页面模式。直接进入落地页、没有交接状态时，也应显示目标视图的正常初始界面。
- 详情页宿主只负责容器、布局、加载态和错误态；高敏数据的请求、处理与 UI 留在卡内。卡内状态交接按实际需求启用，不用 URL、`initData` 或宿主接口传递封闭域状态。
- 需求是“点击某条内容查看其详情”时，卡内必须展示对应条目及详情视图。仅当已确认封闭域且需求明确要求保留用户在 Feed 中已作出的选择状态时，才启用状态交接；Feed 写入后，详情页内嵌的卡还须按 `${SKILL_DIR}/references/opencard/state-sync.md` 读取并消费状态。只写状态、只加载同一张卡或重新展示 Feed 列表，不算该条详情验收通过。
- 只生成 Feed 卡，或目标详情页仅展示普通业务且不需要卡片结果时，不自动增加内嵌组件。

## OpenCard 容器域判定

`MiniappOpenCard` 只是宿主容器，不能单凭组件名称判断开放域或封闭域。沿 `path` 读取实际 OpenCard 子应用的 `config/card-routing.json` 与最终构建产物 `isClosedDomain`，并在生成前核对卡片数据流；封闭域标识只是 SDK 内部的构建派生值，不是业务配置入口：

- 卡片直接调用封闭域高敏 OpenAPI；
- 卡片展示高敏 OpenAPI 返回的原始数据或派生数据；
- 卡片使用高敏数据驱动推荐、分流、排序、展示状态或其他业务逻辑。

命中任一条件，内嵌的 OpenCard 必须使用封闭域：卡内的数据与交互请求由 `opencard/` 发起，相关服务端接口落在 `closed-domain-server/`。三个条件都不满足且用户/平台没有明确选择封闭域卡型时，卡片接口走 `server/`。宿主 Taro 页面只调用 `Network.request` 等普通方法和 `server/` 接口，不直接请求或代理卡内的高敏数据；是否内嵌卡片不改变宿主接口的服务域。


## Taro 用法

```tsx
import { MiniappOpenCard } from '@open-dy/vibecoding-sdk-taro/components/miniapp-open-card'
import { View } from '@tarojs/components'

{/* 无页头、操作栏的全屏承载示例；path 指向卡内页面。 */}
<View className="w-full" style={{ height: '100vh' }}>
  <MiniappOpenCard
    id="open-card"
    appId={OPEN_CARD_ID}
    path="pages/index/index"
    initData={{ source: 'microapp' }}
    style={{ width: '100%', height: '100%' }}
    onLoad={() => console.info('open card loaded')}
    onError={(event) => {
      console.error('open card failed', event.detail)
    }}
  />
</View>
```

此例的直接父容器明确为 `100vh`，组件的 `100%` 高度以该容器为参照，不依赖未确定的页面根节点高度或 flex 剩余空间。仅适用于无其他纵向占位的全屏承载；有页头、操作栏或局部卡片区域时，按实际布局计算或测量可用高度，并设置到组件或直接父容器，不照抄 `100vh` 或固定像素值。加载态、错误态切换也须保留该高度。

`MiniappOpenCard` 必须直接参与页面渲染。禁止使用 `Taro.getEnv()`、`Taro.ENV_TYPE.TT`、`isDouyin`、`isDouyinMiniProgram()`、`process.env.TARO_ENV` 或 `typeof tt` 决定是否返回该组件，也不要为它生成 `isTT ? <MiniappOpenCard /> : null`、H5 占位或降级分支。SDK 内部读取运行环境只用于选择 Card 版本，不是组件展示开关。

## 属性与事件

| Taro 属性 | 要求 | 说明 |
| --- | --- | --- |
| `id` | 建议稳定且唯一 | 标识当前内嵌实例；页面存在多个实例时不得重复。 |
| `path` | 必填 | OpenCard 页面路径，必须与 `opencard/src/app.config.ts` 一致。 |
| `initData` | 生成代码必须显式传对象 | 无初始化数据时写 `initData={{}}`；有数据时直接传普通对象。禁止省略、`undefined`、`null`、数组、基础类型、JSON 字符串或 URL 编码字符串；不传 token、密钥、封闭域开关或封闭域结果。 |
| 环境版本 | SDK 自动处理 | 由宿主 `tt.getEnvInfoSync().microapp.envType` 映射：production → current、development → latest、preview → preview；未知或读取失败时使用 current。业务不传 `envVersion`，不新增同名、全小写或连字符属性。 |
| `appId` | 必填 | 承载当前工程关联的 Card 时固定写 `appId={OPEN_CARD_ID}`；该常量来自构建环境同名变量，并在 JSX 渲染时传给组件。patch 只声明并映射属性，不读取 `APP_ID` / `TARO_APP_ID`，也不提供默认值。`OPEN_CARD_ID` 为空时必须先补齐，禁止回退到宿主 App ID。跨 appId 只有平台 meta 已建立关联时才可能工作，本 skill 不猜测或自动改写该关系。 |
| 高度 | 必填 | 按当前页面布局确定组件最终高度，且必须非零；没有通用固定尺寸。可在组件 `style.height` 直接设置布局确定的值，或由有明确高度的直接父容器配合组件 `className="h-full"` 提供；父级高度不明确时不可只用百分比。 |
| `onLoad` | 建议处理 | 卡片加载成功事件。它只证明容器加载完成，不代表高敏接口调用或业务数据已成功。 |
| `onError` | 必须处理 | 读取并记录 `event.detail.errMsg`，同时保留可用的 `errNo`、`errorCode`、`errorType`，不得静默吞错。 |

原生文档中可能出现 `data` 对象或 TTML 的 `app-id/path/init-data/env-version` 写法；在本仓库的 Taro 业务代码中统一使用上表的 React props，不要混写原生属性名，也不要给组件传 `data` 字符串替代已声明的 props。

## 初始化参数与常见错误

- 无初始化数据：`initData={{}}`；有数据：`initData={{ source: 'microapp' }}`，不要用 `JSON.stringify` 包裹对象。
- 若初始化数据来自接口或外部输入，先核对返回值是否为普通对象。只有源协议明确返回 JSON 字符串时才解析一次，并验证解析后的类型；不得用类型断言把字符串冒充对象。
- 卡片依赖必需初始化字段时，等待对象就绪后再渲染；不要把 `undefined`、`null` 或数组直接传入，也不要用空对象伪装业务参数已就绪。卡片不需要初始化参数时直接传 `{}`。
- 看到 `Value of init-data should be an object`，先检查实际 JSX 是否传了 `initData` 及其运行时类型；不要改 AppID、服务域、环境版本或重新初始化工程来绕过参数错误。
- SDK 源码提供了省略值的空对象默认值和错误类型检查；已发布版本不一定具有该保护。因此生成代码始终显式传对象，不能依赖 SDK 默认值，也不能绕过 SDK 手写原生标签。

## 关联错误与首次预览

- 当 `errMsg` 为 `insertMiniAppOpenCard:fail appId ... is not in associated_info.card_appids`（通常伴随 `errNo: 21102`）时，表示该次内嵌使用的 Card App ID 不在宿主当前加载的关联信息中。按完整错误信息定位，不把其他接口的同号错误混为一谈，也不直接认定平台永久缺少关联。
- 真机 `insertMiniappOpencard: fail can only open associlate card` 也按此关联链排查；核对客户端实际宿主身份（必要时用正式 `getAccountInfoSync().miniProgram.appId` 诊断）、宿主依赖标记和实际上传的包，不仅凭错误猜测 Card ID 填错。
- 先对照错误里的 `appId`、当前 `OPEN_CARD_ID`、宿主构建产物实际传入的值，以及预览使用的关联信息。只使用当前工程的证据；若值不一致，修正已证实有误的配置或构建环境来源并重新构建，不改成宿主 `APP_ID`、另一张卡的 ID 或硬编码值。
- 新增内嵌组件、更改卡片身份或更新工具链后，先确认宿主与卡片的新构建及预览服务均已就绪。若现有预览仍使用旧构建或旧运行时，按工程现有 `pnpm dev` 流程更新预览服务，再通过平台刷新入口重建预览容器；不要仅靠热更新认定关联信息已同步。
- 首次失败、刷新后成功时，对照前后是否使用同一 Card App ID、构建与预览环境，继续检查旧容器状态和预览关联信息的同步顺序。刷新恢复是排查证据，不能单凭它确认根因或宣称首次加载已修复。拿不到关联信息或无法复现首次失败时，说明证据缺口；相同身份在新预览中仍持续失败且关联确实缺失时，才报告平台关联配置问题。
- SDK 组件不能建立平台关联。禁止在业务代码中改写 `associated_info.card_appids`、自动换 AppID、手写 `envVersion`、循环重试插入组件或吞掉 `onError` 来通过校验；保留错误态和实际诊断信息。

## 宿主状态

- 卡片 UI 不复制到宿主 `src/`；宿主只负责容器、加载态、错误态和必要的页面布局。
- 内嵌卡片的页面文案只呈现业务内容和必要的加载、错误提示，不因使用 `MiniappOpenCard` 添加“兴趣数据仅在卡片安全环境内处理”等安全环境、数据隔离或服务域说明标识。续改时移除 Agent 自动添加的此类提示条及其专用占位；数据隔离规则照常执行，业务所需的授权与隐私协议提示保留。
- 仅当已确认封闭域 Card，且用户明确要求把 Feed 中已作出的选择状态保留并恢复到落地页内嵌卡时，才按 `${SKILL_DIR}/references/opencard/state-sync.md` 的“推荐实现：SDK 一次性交接”使用 SDK。状态由 Feed 卡实例写、同一 OpenCard 的卡内实例读并一次性消费；宿主不得读取、转发或把它放进 `initData`、URL、普通接口或 `postMessage`。没有该需求时不增加交接逻辑。
- 这条运行时 API 的跨容器可见性必须在目标预览/真机链路验证；本地 mock 或容器加载成功不算数据交接验收通过。

## 嵌套与交互边界

- 小程序可以内嵌 OpenCard；但封闭域卡片内部不得继续嵌套另一张卡。
- 跨 appId 内嵌必须已有平台 meta 关联，不能只靠传入另一个 appId 绕过。
- `tt.createOpenCardContext` 的消息能力不是完成基础内嵌的必要条件；确有宿主到卡片通信需求时才使用，并以当前平台类型与文档为准。消息不得携带 token、密钥或用来切换封闭域模式。
- 避免宿主列表与卡片内部形成竞争性的纵向滚动；若业务确需滚动组合，必须在真机验证外层列表行为，不能用未在 Taro 类型或模板中声明的原生属性蒙混通过。


## 嵌入高度链路与预览取证

- 实现前读取目标页面与 app 样式，明确页面可用高度、导航 / 底部区域占用和嵌入区域高度来源。禁止仅凭 `min-height` / `min-h-screen` 加多层 `flex-1`，就假定组件的 `height: 100%` / `h-full` 能正确解析；必须建立可确定的高度链路并核对实际结果。不要将信息流 300 / 436 槽高无条件套到落地页。
- 实际预览分别记录外层容器、`MiniappOpenCard` 节点和内部 iframe（预览环境可访问时）的宽高，确认组件和内容视口非零且符合布局预期。外层背景有高度、组件只剩 1px 或内部 iframe 高度为 0，均不算渲染成功；分别检查初次加载、加载完成及重新进入页面后的尺寸，区分高度塌陷与数据加载失败。
- DOM / iframe 尺寸检查仅用于预览取证，不得向业务代码注入 DOM 操作或修改预览 SDK 绕过布局问题。静态检查与实际预览分别记录；未取得实际预览或无法读取内部尺寸时，将对应项列为待验证，不宣称视觉验收通过。

## 验收

1. 用户指定的宿主或 Card 业务 TSX 实际存在 `MiniappOpenCard`，且没有直接书写原生 `<miniapp-open-card>`、自行补类型或重复注册标签映射。
2. `path` 在 OpenCard 页面配置中存在；`appId={OPEN_CARD_ID}` 且构建环境中的 `OPEN_CARD_ID` 非空；没有用 `APP_ID` / `TARO_APP_ID` 兜底；环境版本由 SDK 处理。
3. `MiniappOpenCard` 最终高度由页面布局确定且非零：组件自身设置对应的 `style.height`，或直接父容器有对应的确定高度且组件使用 `h-full`；使用百分比时已确认高度参照有效，没有照抄通用固定尺寸。预览中检查组件及其 iframe 的实际高度均大于零；真机核对原生容器可见，不能用 `onLoad` 成功或父容器可见代替尺寸验收。
4. JSX 显式传入 `initData` 普通对象；无数据时为 `{}`，异步必需参数已就绪，未传 JSON 字符串、数组或空值。
5. `onError` 记录 `event.detail`，加载失败不会被静默忽略。
6. 组件没有被任何抖音环境、Taro 平台或 `tt` 可用性判断包裹，页面渲染路径始终包含 `MiniappOpenCard`。
7. `pnpm --dir opencard run build:pack` 和根项目 `pnpm verify` 通过；追踪根工程实际 pack 入口，确保宿主与卡片 ZIP 都刷新。核对 ZIP 内宿主身份为 `APP_ID`、内嵌目标为 `OPEN_CARD_ID`、宿主 `app.json` 的 `isDependCard === true`；卡片身份为同一 `OPEN_CARD_ID`，封闭域卡 `app.json` 的 `isClosedDomain === true`。不要仅凭输出目录已更新就认定上传包也已更新。
8. Feed → 详情页场景核对实际点击目标、宿主页面注册与内嵌卡 `path`；已确认封闭域且需求明确要求保留用户选择状态时，额外验证选中条目在卡内恢复为对应详情；默认在 detail 承接，没有额外把同一组件放到首页。用户明确要求首页内嵌的场景按其指定位置验收。
9. 内嵌卡验证新预览首次进入目标页及刷新后再次进入，均实际触发 `onLoad` 且无关联错误；业务内容另行核对。若只有刷新后成功，首次加载仍未验收通过，必须保留未验证项。
