# OpenCard Taro 运行时调用约束

本 reference 只维护 OpenCard Taro 的共性运行时约束：白名单分层、生命周期与 root helper、`useCardTaro` 时序和禁用边界。具体 API、组件与生成规则分别由本 Skill 的能力索引和 `douyin-interest-card-generate` 维护。

## 读取时机

- 生成或审查任何 `@tarojs/taro` API 调用、`useCardTaro`、页面生命周期 Hook。
- 生成或审查网络请求、storage、system/device、media（图片/视频/音频）、location、context 工厂等实例能力。
- 从 Web / 普通小程序 API 迁移到兴趣卡。
- 排查 API 不可用、root 暴露实例 API、`useLaunch`、`CARD_INSTANCE_TARO_KEYS` eslint 约束等问题。

纯样式、纯组件结构、纯服务端变更可不读本文件。

## 能力来源与白名单分层

- 业务代码只从 `@tarojs/taro` 导入实际使用的 API。当前支持列表以 `@tarojs/shared/dist/open-card-manifest.js` 暴露的 OpenCard manifest 为**单一事实源**，并由 ESLint、类型和构建链统一消费。不要手写、复制或用 `declare module '@tarojs/taro'` 覆盖 API 表。
- API 按 manifest 数组分为四层，使用方式不同：

| 分层 | manifest 数组 | 使用方式 |
| --- | --- | --- |
| 生命周期 Hook | `LIFECYCLE_TARO_KEYS` | 组件顶层具名 Hook |
| Root 共享 helper | `SHARED_TARO_KEYS` | root `Taro.xxx` 直接调用 |
| OpenCard 注入 Hook | `useCardTaro` | 组件顶层 Hook（`ROOT_TARO_KEYS = LIFECYCLE + SHARED + useCardTaro`） |
| Card 实例 API | `CARD_INSTANCE_TARO_KEYS` | **只能**通过 `useCardTaro((taro) => ...)` 获取实例化 facade |

- root `Taro.xxx` 只允许 `SHARED_TARO_KEYS`、生命周期 Hook 和 `useCardTaro`。任何需要真实调用 TT 端能力或依赖页面实例的 API（`CARD_INSTANCE_TARO_KEYS`）都必须通过 `useCardTaro` 获取，**绝不**出现在 root，也不能具名导入或从 `Taro` 解构。
- 生成业务代码时禁止从 `Taro.getCurrentInstance().tt`、`getCurrentInstance().tt` 或全局 `tt` 读取实例 API。`getCurrentInstance().tt` 是运行时内部原始 CardModel / ComponentModel `tt`，不会保证走 OpenCard 的 Promise/callback 包装；业务必须使用 `useCardTaro` callback 参数。
- 推荐固定导入形态：`import Taro, { useLoad, useCardTaro } from "@tarojs/taro"`。生命周期 Hook 和 `useCardTaro` 用具名导入并在组件顶层调用；其余 root helper 统一用 `Taro.xxx`。禁止 `import { Taro } from "@tarojs/taro"` 或 `import * as Taro from "@tarojs/taro"`，也不要为 root helper 生成 `import { canIUse } from "@tarojs/taro"` 或 `const { canIUse } = Taro`。

## 生命周期 Hook（`LIFECYCLE_TARO_KEYS`）

| Hook | 说明 |
| --- | --- |
| `useLoad` | 页面加载 Hook；Card 数据读取入口，支持 `(query, data)` 两个参数 |
| `useShareAppMessage` | 兴趣卡页面分享配置 Hook；在页面入口注册，作品卡不支持 |
| `useReady` | 页面初次渲染完成 Hook |
| `useDidShow` | 页面显示 Hook |
| `useDidHide` | 页面隐藏 Hook |
| `useUnload` | 页面卸载 Hook |
| `useError` | 应用错误 Hook |
| `useUnhandledRejection` | 未处理 Promise rejection Hook |

- `useLaunch` **不属于** OpenCard 能力，patch 中已不提供该 Hook；不要生成任何 `useLaunch` 导入、标识符或调用，也不要为应用启动逻辑创建 `app.ts` / `app.tsx`。初始化逻辑由页面入口内的 `useLoad` + `useCardTaro` + `tryBootstrapCardData()` 协调完成。
- 兴趣卡分享按钮、客户端版本检测及页面入口注册方式见 `component/button.md`；抖音 iOS / Android / 鸿蒙目标最低客户端版本为 41.6.0，实际支持以客户端合入和发布为准。
- Card 数据在 `useLoad((...args) => { const data = args[1]; ... })` 中读取 `stateData` / `userInitialData`，不要用 `declare module '@tarojs/taro'` 覆盖类型（会破坏 `request` 等声明）。

## Root 共享 helper（`SHARED_TARO_KEYS`）

不依赖真实 TT 端能力，直接用 `Taro.xxx`：

| API | 用法 |
| --- | --- |
| `eventCenter` | `Taro.eventCenter` |
| `getCurrentInstance` | `Taro.getCurrentInstance()`；读取当前实例元信息。仅上报 Actual TTI 时，允许在页面根组件缓存 `.page`，首屏可交互后通过该页面的 `setData` 写入顶层 `__lynx_timing_actual_tti`。不允许通过 `.tt` 调用 Card 实例 API |
| `getEnv` | `Taro.getEnv()` |
| `ENV_TYPE` | `Taro.ENV_TYPE`；是 `getEnv` 的伴随常量，不是 CardModel API |
| `nextTick` | `Taro.nextTick(...)` |

- `env`、`canIUseWebp` **不在** OpenCard API 面：不要写 `Taro.env`、`import { env }`、`useCardTaro((taro) => taro.env)` 或 `Taro.canIUseWebp`。
- root `onError` / `offError` / `onUnhandledRejection` / `offUnhandledRejection` 不属于 root API（OpenCard 没有用户 `App({})` 错误事件源）；需要错误处理用 `useError` / `useUnhandledRejection` Hook，不要用本地 Set 或空函数伪造监听。

## `useCardTaro`

`useCardTaro` 是 `@tarojs/taro` OpenCard profile 的正式导出，像 `useLoad` 一样从 `@tarojs/taro` 直接导入；不要从 `@tarojs/runtime`、`@tarojs/plugin-framework-react` 或插件内部 runtime 文件导入。

- 它是 React Hook，基于 `useRef` + `useEffect` 封装，必须按 Hook 规则在组件顶层调用，不能写在条件分支、循环、事件回调、`useEffect` 回调或普通工具函数里。它的 **callback** 才是执行 TT / Card 实例 API 的位置。
- 运行时 callback 参数是每个组件实例独立的 Taro facade，底层调用 CardModel / ComponentModel `tt`，并按 manifest 对异步 API 做 Promise/callback 包装。多卡共存时各 Card 拿到独立 facade，不要缓存或复用全局 Taro 对象承接实例 API。**业务代码按 TT / OpenCard 语义编写，不要为预览环境单独写 H5 降级分支。**
- 封装 `useCardTaro` 能力时，封装函数必须显式接收 `taro`（建议作为第一个参数），再由封装内部调用 `taro.xxx`。
- 小程序跳转的封装选择与 `envVersion` 兼容规则见 `api/navigate-to-mini-program.md`；无论选择哪种方式，`taro` 均必须来自同一页面的 `useCardTaro` callback。
- `openCardTaro` 只是模板内的业务兼容别名，必须直接指向 `Taro.openCard.InstanceTaro`；不要在模板里手写或复制 OpenCard API 表。

### 时序

1. React render 阶段调用 `useCardTaro(callback)`，OpenCard 只记录最新 callback，并通过 `Taro.getCurrentInstance()` 解析当前页面实例。
2. 如果当前页面实例上的 CardModel / `tt` 未变化，`useCardTaro` 复用上一次构造的实例化 Taro；callback inline 也不会因函数身份变化反复触发 effect。
3. React commit 后进入 `useEffect` 阶段，OpenCard 才调用最新 callback，并把实例化后的 `taro` 传入。
4. callback 内可以安全执行 `taro.request`、`taro.login`、`taro.getStorageSync` 等副作用，也可以把 `taro` 写入 `useRef` 后触发一次 bootstrap。
5. callback 不会在当前 render 中同步产出可渲染数据；需要渲染的数据必须通过 `useState` / `useRef` + 幂等 bootstrap 写回，避免在 callback 中无条件反复 `setState`。
6. `useLoad((query, data) => ...)` 与 `useCardTaro` effect 的先后顺序不做保证；页面应把 `query/data` 和 `taro` 分别写入 ref，再用 `bootstrappedRef` 合并触发一次初始化。禁止在 `useLoad` 中直接 `void bootstrapCardData()`（此时 `taroRef` 可能尚未赋值）。

### 推荐写法（Card 数据：stateData → userInitialData → network）

```tsx
import { useCallback, useRef } from "react";
import { useLoad, useCardTaro } from "@tarojs/taro";
import {
  extractOpenCardLoadData,
  resolveCardData,
  type OpenCardLoadData,
} from "@/services/card-data";

export default function IndexPage() {
  const bootstrappedRef = useRef(false);
  const loadDataRef = useRef<OpenCardLoadData>();
  const taroRef = useRef<openCardTaro>();

  const bootstrapCardData = useCallback(async () => {
    const taro = taroRef.current;
    if (!taro) return;
    const cardData = await resolveCardData(taro, loadDataRef.current);
    // 用 cardData.views[activeViewId] 渲染
  }, []);

  const tryBootstrapCardData = useCallback(() => {
    if (bootstrappedRef.current || !taroRef.current) {
      return;
    }
    bootstrappedRef.current = true;
    void bootstrapCardData();
  }, [bootstrapCardData]);

  useLoad((...args: unknown[]) => {
    const query = args[0] as Record<string, unknown> | undefined;
    const data = args[1] as OpenCardLoadData | undefined;
    loadDataRef.current = extractOpenCardLoadData(query, data);
    tryBootstrapCardData();
  });

  useCardTaro((taro) => {
    taroRef.current = taro;
    tryBootstrapCardData();
  });

  return null;
}
```

平台 Card 原生 onLoad 第二参（字段名与基础库一致）：

```js
onLoad(query, data) {
  const { stateData, userInitialData } = data;
}
```

network 兜底封装（仅在前两者无有效 CardData 时使用）：

```ts
import { Network } from '@/network'

export async function fetchCardData(taro: openCardTaro) {
  return Network.request(taro, {
    url: '/api/dy_card/data',
    method: 'GET',
  })
}
```

非真实 TT 端 root helper 使用 `Taro.xxx`：

```tsx
import Taro, { useReady } from "@tarojs/taro";

export default function IndexPage() {
  useReady(() => {
    const env = Taro.getEnv();
    const envType = Taro.ENV_TYPE;
    Taro.nextTick(() => {
      console.log(env, envType);
    });
  });

  return null;
}
```

## Card 实例 API

Card 实例能力必须先检索 `api/capability-index.json`，再读取命中的 `api/${detail}.md`。具体 API 的参数、返回形态、调用示例、上下文对象方法和跳转边界只在对应详情文件维护，本文件不重复列能力表或示例。

共性调用约束：

- 只能使用 `useCardTaro((taro) => { ... })` 注入的当前卡片实例；禁止 root `Taro.xxx`、具名导入、从 `Taro` 解构、`Taro.getCurrentInstance().tt` / `getCurrentInstance().tt` 和全局 `tt`。
- 封装函数必须显式接收当前 `taro`；上下文、任务和链式能力继续调用返回对象的方法，不得把对象方法当成顶层 API。
- 业务 HTTP 请求统一走 `Network.request(taro, options)`，不要在 services / pages 中直接调用 `taro.request` 或 `callContainer`。
- 业务按 TT / OpenCard 语义实现，不要为预览环境新增 H5 降级或双端分支。

## 禁用 API 与错误写法

- manifest 未列出的路由、TabBar、设备、分享、支付、文件、AI、Worker、WXML、ext、ad、skyline、cloud(root)、alipay、qq、swan 等能力默认不可用。
- 不要生成 `Taro.navigateTo` / `redirectTo` / `reLaunch` / `switchTab`、`tabBar` 配置或 TabBar 图标资源。
- `showLoading`、`hideLoading`、`setBackgroundColor`、`useLaunch`、`useRouter`、`showToast`、`Taro.env`、`Taro.canIUseWebp` 不在 OpenCard profile 中。
- root `Taro.initPxTransform` / `Taro.pxTransform` 和 `Link`、`interceptors`、`options`、`Current`、`Behavior`、`Events`、`preload`、`history`、`requirePlugin`、`getApp`、`getAppInfo` 不属于 OpenCard 业务 API。
- 业务源码统一只写 `@tarojs/taro`，不要直接导入平台内部包或子路径。

以下写法都绕过了当前卡片实例，禁止生成：

```ts
import Taro, { request as taroRequest } from "@tarojs/taro";

Taro.request({ url: "/api/dy_card/data" });
taroRequest({ url: "/api/dy_card/data" });
const { request } = Taro;
Taro.getCurrentInstance().tt?.request({ url: "/api/dy_card/data" });
tt.request({ url: "/api/dy_card/data" });
```

## 自查清单

- [ ] 只使用 manifest 四层内的能力；root 与 Card 实例 API 没有混用。
- [ ] `useCardTaro` 在组件顶层调用，封装显式接收当前 `taro`。
- [ ] `useLoad` 与 `useCardTaro` 通过幂等 bootstrap 协调，初始化只执行一次。
- [ ] 具体调用已读取对应 `api/${detail}.md`，并按其中的返回形态和示例实现。
- [ ] 业务请求走 `Network.request(taro, options)`，没有在 services / pages 中直调底层网络能力。
- [ ] 未使用 root / global `tt`、`getCurrentInstance().tt`，也未为预览环境添加 H5 分支。
