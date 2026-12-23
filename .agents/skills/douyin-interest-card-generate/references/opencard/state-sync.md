# 封闭域 OpenCard 用户选择状态保留与恢复

当 OpenCard 使用封闭域模式，且需求明确要求在 Feed 跳转后，由落地页内嵌卡保留并恢复用户在 Feed 中已作出的选择状态时，读取本 reference。选择状态包括已选答案、筛选项或选中条目等。

## 封闭域配置

原生状态 API 和 SDK 状态交接均用于封闭域 OpenCard，使用前核对以下配置：

- 工程 `config/card-routing.json` 中的 `cardData.serviceDomain` 为 `closed`。
- SDK 构建生成的 `opencard/dist/app.json` 中的 `isClosedDomain` 为 `true`。

真机验证时，确认 Feed 和落地页内嵌卡加载的是该封闭域构建对应的卡片包。宿主内嵌方式见 [miniapp-open-card.md](../microapp/miniapp-open-card.md)。

## 先选择语义

| 需求 | 使用方式 | 读取后的状态 |
| --- | --- | --- |
| 显式保存、再次读取同一卡片的共享快照 | 实例 `setOpenCardDataSync` / `getOpenCardDataSync` | 原生读取不消费、不自动清空 |
| Feed 点击后，在小程序内嵌卡恢复这一次交互 | SDK `navigateToMiniProgramWithOpenCardPageState` / `getOpenCardLandingPageState` | SDK 封装一次性交接；有效状态读取后消费，默认有效期 30 分钟 |

这两个原生 API 是同步读写快照，不是订阅或广播；写入不会自动更新另一个已渲染实例的 React state。不要承诺实时双向同步或持久化。Feed → 落地页场景优先使用 SDK，不另写一套消费协议，也不同时额外写一次原生交接数据。

## 调用前提与身份

- 交互状态在卡内读写，宿主小程序仅负责承载内嵌卡。
- Feed 与落地页 `MiniappOpenCard` 使用**同一 `OPEN_CARD_ID`**。`APP_ID` 是宿主小程序身份，用于导航目标；`OPEN_CARD_ID` 是卡片身份，用于 `MiniappOpenCard.appId`，二者不能互换。使用构建注入的正式全局常量与 SDK 类型，不硬编码样例 ID 或自行补声明。
- 导航 `options.path` 对应根小程序已注册页面，例如 `pages/detail/index`；该页内的 `MiniappOpenCard.path` 对应 `opencard/` 已注册页面，例如 `pages/landing/index`。卡片的 Feed 与 landing 可用独立页面入口复用业务组件。不要用 query、`initData.source` 或是否读到状态判断页面模式。
- 宿主需要正确的卡片依赖配置及平台关联；按 [内嵌组件前置条件与关联排查](../microapp/miniapp-open-card.md) 核对 `isDependCard`、实际身份和新构建。该标记不能代替平台关联。
- 使用当前工程实际解析的 SDK / Taro 类型。以下示例要求 SDK 内部按 `{ data: ... }` 调用原生 setter；若已安装旧版本仍裸传对象，应在任务范围内修复或升级 SDK，超出范围则报告依赖阻塞。不要在业务 payload 外多包一层 `data` 来补偿 SDK 错误；源码修复也不等于已发布包包含修复。

## 两个原生 API 的准确契约

| API | 参数与返回 | 注意 |
| --- | --- | --- |
| `taro.setOpenCardDataSync({ data: patch })` | `data` 必填，为 `Record<string, unknown>` | 不裸传业务对象，不传 storage 的 `key`；TT facade 绑定实例后原样转发，不自动包装 |
| `taro.getOpenCardDataSync()` | 无参，返回 `{ data: Record<string, unknown> \| null }` | 从结果 `.data` 取业务快照；重复读取不自动消费 |

基础库从 `1.6.0` 起提供，可通过实例 `taro.canIUse('setOpenCardDataSync')` / `taro.canIUse('getOpenCardDataSync')` 探测。`data` 使用可 JSON 序列化的普通对象；写入由宿主合并字段，省略旧字段不等于删除。业务使用自己的顶层命名空间，需要清空时显式写 `null`；不要占用 SDK 内部交接字段。

```ts
// taro 必须来自当前 Card 的 useCardTaro；这是原生快照示例，不是 SDK 交接协议。
function saveProgress(taro: openCardTaro, step: number) {
  taro.setOpenCardDataSync({ data: { lessonProgress: { step } } })
}

function readProgress(taro: openCardTaro): unknown {
  return taro.getOpenCardDataSync().data?.lessonProgress
}

function clearProgress(taro: openCardTaro) {
  taro.setOpenCardDataSync({ data: { lessonProgress: null } })
}
```

原生 API 不校验业务结构；使用读取结果前自行校验。只交接恢复界面所需的最小非敏感状态，不传 token、OpenID 或用户画像，不经 URL、`initData`、宿主、`postMessage` 或服务端中转。

## 推荐实现：SDK 一次性交接

**Feed 侧**：保存当前卡实例，用户点击时传当前交互值。以下片段放在 Feed 页面组件内部，`step`、`message` 来自该组件的业务 state；导入、handler 和错误态接入已有页面。导航写入失败时不跳转，业务捕获并展示失败。

```tsx
import { useRef, useState } from 'react'
import { useCardTaro } from '@tarojs/taro'
import { navigateToMiniProgramWithOpenCardPageState } from '@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard'

const taroRef = useRef<openCardTaro>()
const busyRef = useRef(false)
const [handoffError, setHandoffError] = useState('')
useCardTaro((taro) => { taroRef.current = taro })

const continueFlow = async () => {
  const taro = taroRef.current
  if (!taro || busyRef.current) return
  busyRef.current = true
  setHandoffError('')
  try {
    await navigateToMiniProgramWithOpenCardPageState(
      taro,
      { path: 'pages/detail/index' }, // 宿主已注册页面；appId 默认取 APP_ID。
      { step, message }, // 直接传业务 payload，不手动包装 data 或 SDK envelope。
    )
  } catch (error) {
    setHandoffError(error instanceof Error ? error.message : String(error))
  } finally {
    busyRef.current = false
  }
}
```

**落地页内嵌 Card 侧**：在 landing 页面组件内用自己的 `useCardTaro` 读取一次，不能放在 Feed 和 landing 共用的无条件初始化流程里。下面保留已恢复值供渲染使用，泛型 `unknown` 后校验业务字段；泛型断言本身不构成校验。

```tsx
import { useRef, useState } from 'react'
import { useCardTaro } from '@tarojs/taro'
import { getOpenCardLandingPageState } from '@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard'

type Progress = { step: number; message: string }
function isProgress(value: unknown): value is Progress {
  return typeof value === 'object' && value !== null
    && 'step' in value && typeof value.step === 'number'
    && Number.isInteger(value.step) && value.step >= 0
    && 'message' in value && typeof value.message === 'string'
}

// 以下 hooks 放在 landing 页面组件内部。
const consumedRef = useRef(false)
const [handoff, setHandoff] = useState<Progress>()
const [handoffError, setHandoffError] = useState('')
useCardTaro((taro) => {
  if (consumedRef.current) return
  consumedRef.current = true
  try {
    const restored = getOpenCardLandingPageState<unknown>(taro)
    if (isProgress(restored)) setHandoff(restored)
  } catch (error) {
    setHandoffError(error instanceof Error ? error.message : String(error))
  }
})
```

SDK 保留无关共享字段，写入带版本与时间戳的 envelope；消费时显式置空内部交接字段。重复读取返回空是 SDK 协议的结果，不能据此描述原生 getter。业务数据异步到达时，用保留的 `handoff` 校验题号或匹配条目，不重新读取消费；直接进入、缺失、无效或过期时使用 landing 的正常初始界面。把示例的两个 state 接入业务展示与错误 UI，不能只写 helper 调用而不恢复界面。

## 常见错误按证据定位

| 现象 | 先检查 |
| --- | --- |
| `only support in card` | 调用是否在 Card 的 `useCardTaro`；当前客户端实际域状态、路由与已加载卡版本。开放域 Card 也可能报此错，不直接断言绑定丢失 |
| setter `invalid params` | 实际进入原生层的参数是否为 `{ data: object }`，以及实际加载的 SDK 版本；模拟器接受裸对象不证明真机支持 |
| `can only open associlate card` / `associated_info.card_appids` | 按内嵌组件 reference 核对真机宿主身份、`OPEN_CARD_ID`、平台关联、`isDependCard` 及新上传的宿主和卡片包；不要只猜 Card ID 填错 |
| SDK 读取为空或恢复后又重置 | 是否同一 Card ID、是否提前消费或重复读取、是否过期，以及异步数据初始化是否覆盖已恢复值；不能用伪造默认进度表示同步成功 |

排查关联错误时，SDK 组件与构建标记都不能建立平台关联。需要平台信息但取不到时报告证据缺口，不修改关联白名单绕过检查。

## 验证这条链路

1. 先运行相关类型、lint、构建与 verify；检查实际交付的宿主和卡片 ZIP：宿主身份为 `APP_ID`、内嵌目标为 `OPEN_CARD_ID`、宿主 `isDependCard === true`，卡片身份为同一 `OPEN_CARD_ID` 且 `isClosedDomain === true`。旧根 `build:pack` 不一定刷新全部 ZIP，追踪真实 pack 入口，不用新目录配旧压缩包验收。
2. 在 Feed 主动改成区别于默认值的题号、消息或条目，再点击携带状态打开小程序；确认**真正内嵌卡的业务 UI**恢复这些值。`onLoad` 或写入成功都不能代替恢复验证。
3. SDK 场景验证再次读取为空、不重放已消费状态，以及直接打开 landing 的初始 UI；原生快照场景则验证重复读取仍有值，显式清空后才为空。两种结果不能混用。
4. 分别报告 SDK 协议测试、PCSDK 模拟器和真机证据；静态检查及模拟器通过不代替真机结论。目标环境实测不共享时报告阻塞，不另换中转通道。
