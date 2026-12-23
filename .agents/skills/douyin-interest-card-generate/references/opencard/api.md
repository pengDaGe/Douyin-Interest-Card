# 兴趣卡 Taro API 能力参考

本 reference 是 OpenCard Taro **运行时 API** 能力的单一事实源，负责 API 白名单分层、`useCardTaro` 使用方式与时序、实例 API 的 promise / 直接语义，以及禁用 API。组件白名单与组件属性读取 `${SKILL_DIR}/references/opencard/components.md`；TSX 节点结构、JSX 表达式、事件写法读取 `${SKILL_DIR}/references/opencard/taro-dsl.md`；CSS 渲染差异读取 `${SKILL_DIR}/references/opencard/rendering.md`。

## 读取时机

- 生成或审查任何 `@tarojs/taro` API 调用、`useCardTaro`、页面生命周期 Hook。
- 生成或审查网络请求、storage、system/device、media（图片/视频/音频）、location、context 工厂等实例能力。
- 从 Web / 普通小程序 API 迁移到兴趣卡。
- 排查 API 不可用、root 暴露实例 API、`useLaunch`、`CARD_INSTANCE_TARO_KEYS` eslint 约束等问题。

纯样式、纯组件结构、纯服务端变更可不读本文件。

## 能力来源与白名单分层

- 业务代码只从 `@tarojs/taro` 导入实际使用的 API。当前支持列表以 OpenCard SDK 内置的 `@tarojs/shared/dist/open-card-manifest.js` 为**单一事实源**，并由 ESLint、类型和构建链统一消费。不要手写、复制或用 `declare module '@tarojs/taro'` 覆盖 API 表。
- API 按 manifest 数组分为四层，使用方式不同：

| 分层 | manifest 数组 | 使用方式 |
| --- | --- | --- |
| 生命周期 Hook | `LIFECYCLE_TARO_KEYS` | 组件顶层具名 Hook |
| Root 共享 helper | `SHARED_TARO_KEYS` | root `Taro.xxx` 直接调用 |
| OpenCard 注入 Hook | `useCardTaro` | 组件顶层 Hook（`ROOT_TARO_KEYS = LIFECYCLE + SHARED + useCardTaro`） |
| Card 实例 API | `CARD_INSTANCE_TARO_KEYS` | **只能**通过 `useCardTaro((taro) => ...)` 获取实例化 facade |

- root `Taro.xxx` 只允许 `SHARED_TARO_KEYS`、生命周期 Hook 和 `useCardTaro`。任何需要真实调用 TT 端能力或依赖页面实例的 API（`CARD_INSTANCE_TARO_KEYS`）都必须通过 `useCardTaro` 获取，**绝不**出现在 root，也不能具名导入或从 `Taro` 解构。
- 普通业务必须使用 `useCardTaro` callback 参数，不从 `getCurrentInstance().tt` 读取实例 API；所有卡代码均禁止全局 `tt`。仅 SAR 平台适配层允许在 facade 确实缺少必要能力时，尝试当前 Page/Card model 的 `tt`（页面为 `Taro.getCurrentInstance().page?.tt`），不能直接读 `Taro.getCurrentInstance().tt`，按下文“SAR 平台适配例外”执行。原始对象不保证有 facade 的 Promise/callback 包装。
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
- Card 数据在 `useLoad((...args) => { const data = args[1]; ... })` 中读取 `stateData` / `userInitialData`，不要用 `declare module '@tarojs/taro'` 覆盖类型（会破坏 `request` 等声明）。

## 兴趣卡分享

在兴趣卡页面入口注册一次 `useShareAppMessage`；官方入口的 `from` 为 `menu`，卡内分享按钮为 `button`。`targetType: 1` 指向兴趣卡列表，`2` 指向落地页，省略时为 `1`。官方入口固定回到列表并忽略开发者 `path`；按钮入口保留开发者的 `path` 及业务参数。作品卡不使用此能力。

兴趣卡 Card 分享以抖音 iOS / Android / 鸿蒙客户端 `41.6.0` 为目标最低版本（实际支持以客户端合入和发布为准）；其他未知平台不可按支持处理。此版本判断以客户端与 Card 基础库匹配为前提，不验证动态基础库版本。

通过 `useCardTaro` 的实例 `taro.getSystemInfoSync()` 读取宿主 `appName`、客户端 `version` 和系统 `platform`；以 `appName` 识别宿主（忽略大小写，抖音为 `Douyin`），不要用 `platform` 识别宿主。当前客户端的兴趣卡分享仅支持抖音宿主，抖音极速版、抖音火山版等其他宿主暂不支持，待客户端支持后可调整限制。iOS / Android / 鸿蒙真机按数字段比较版本与 `41.6.0`；不要比较操作系统 `system` 或 `SDKVersion`，也不要用 `canIUse('button.open-type.share')` 代替。`platform` 为 `devtools` 时可使用分享按钮验证预览流程；模拟器的实际支持以预览结果为准。卡片实例暂不可用时系统信息读取可能抛错，这不代表客户端版本过低。推荐在当前卡片组件内保留上一次有效的版本判断结果，后续读取异常或数据无效时不要覆盖；首次尚无有效结果、无法识别宿主或版本、未知平台时保持未知，不按支持处理。低版本和未知状态如何呈现由开发者按产品需要决定，例如隐藏按钮或提示重试；下面的隐藏按钮仅为示例。`useShareAppMessage` 仍须在组件顶层无条件注册。

示例：

```tsx
import { useState } from 'react';
import { Button, View } from '@tarojs/components';
import { useCardTaro, useShareAppMessage } from '@tarojs/taro';

// 仅对已验证格式的版本按数字段比较，避免用字符串比较版本号。
function supportsShareVersion(version: unknown): boolean {
  if (typeof version !== 'string' || !/^\d+(\.\d+)+$/.test(version)) return false;
  const current = version.split('.').map(Number);
  const minimum = [41, 6, 0];
  for (let i = 0; i < Math.max(current.length, minimum.length); i++) {
    const difference = (current[i] ?? 0) - (minimum[i] ?? 0);
    if (difference !== 0) return difference > 0;
  }
  return true;
}

export default function CardPage() {
  const [supportShare, setSupportShare] = useState<boolean | null>(null);
  useCardTaro((taro) => {
    try {
      const { version, platform, appName } = taro.getSystemInfoSync();
      const os = typeof platform === 'string' ? platform.toLowerCase() : '';
      const host = typeof appName === 'string' ? appName.trim().toLowerCase() : '';
      if (os === 'devtools') {
        setSupportShare(true);
      } else if (host && host !== 'douyin') {
        setSupportShare(false);
      } else if (host === 'douyin' && ['ios', 'android', 'harmony', 'openharmony'].includes(os) && typeof version === 'string' && /^\d+(\.\d+)+$/.test(version)) {
        setSupportShare(supportsShareVersion(version));
      }
    } catch (error) {
      console.warn('读取客户端版本失败，保留已有判断', error);
    }
  });
  useShareAppMessage(({ from }) => from === 'button' ? {
    targetType: 2,
    path: '/pages/index/index?roomId=1001',
    success: (result) => console.log('分享成功', result),
    fail: (error) => console.error('分享失败', error),
    complete: (result) => console.log('分享结束', result),
  } : {});
  return (
    <View>
      {supportShare === true ? (
        <Button openType='share'>分享</Button>
      ) : null}
    </View>
  );
}
```

分享由用户点击按钮触发，不要在 `onClick` 中再次手动发起。结果回调以宿主返回为准；模拟器提示和面板打开都不代表分享成功。

## Root 共享 helper（`SHARED_TARO_KEYS`）

不依赖真实 TT 端能力，直接用 `Taro.xxx`：

| API | 用法 |
| --- | --- |
| `eventCenter` | `Taro.eventCenter` |
| `getCurrentInstance` | `Taro.getCurrentInstance()` 读取当前实例元信息，Actual TTI 可按 `${SKILL_DIR}/references/common/first-screen.md` 取 `.page` 调用 `setData`。SAR 必要缺失能力的原始 tt 后备仅限下文例外 |
| `getEnv` | `Taro.getEnv()` |
| `ENV_TYPE` | `Taro.ENV_TYPE`；是 `getEnv` 的伴随常量，不是 CardModel API |
| `nextTick` | `Taro.nextTick(...)` |

- `env`、`canIUseWebp` **不在** OpenCard API 面：不要写 `Taro.env`、`import { env }`、`useCardTaro((taro) => taro.env)` 或 `Taro.canIUseWebp`。
- root `onError` / `offError` / `onUnhandledRejection` / `offUnhandledRejection` 不属于 root API（OpenCard 没有用户 `App({})` 错误事件源）；需要错误处理用 `useError` / `useUnhandledRejection` Hook，不要用本地 Set 或空函数伪造监听。

## `useCardTaro`

`useCardTaro` 是 `@tarojs/taro` OpenCard profile 的正式导出，像 `useLoad` 一样从 `@tarojs/taro` 直接导入；不要从 `@tarojs/taro/runtime`、`@tarojs/taro/plugin-framework-react` 或插件内部 runtime 文件导入。

- 它是 React Hook，基于 `useRef` + `useEffect` 封装，必须按 Hook 规则在组件顶层调用，不能写在条件分支、循环、事件回调、`useEffect` 回调或普通工具函数里。它的 **callback** 才是执行 TT / Card 实例 API 的位置。
- 运行时 callback 参数是每个组件实例独立的 Taro facade，底层调用 CardModel / ComponentModel `tt`，并按 manifest 对异步 API 做 Promise/callback 包装。多卡共存时各 Card 拿到独立 facade，不要缓存或复用全局 Taro 对象承接实例 API。**业务代码按 TT / OpenCard 语义编写，不要为预览环境单独写 H5 降级分支。**
- 封装 `useCardTaro` 能力时，封装函数必须显式接收 `taro`（建议作为第一个参数），再由封装内部调用 `taro.xxx`。
- 生成的 Card 业务与适配代码不声明名为 `tt` 的变量（包括 `const` / `let` / `var`、解构和 `declare`），也不把 hook 参数改名为 `tt`。hook facade 命名为 `taro`，显式注入的平台对象命名为 `api`；仅当对应场景已允许原始实例后备时使用 `rawTT`。局部 `tt` 能避开全局访问检查，不代表符合实例 API 规则；改名后仍须核实对象来源、就绪时序和绑定。
- `openCardTaro` 只是模板内的业务兼容别名，必须直接指向 `Taro.openCard.InstanceTaro`；不要在模板里手写或复制 OpenCard API 表。

### 时序

1. React render 阶段调用 `useCardTaro(callback)`，OpenCard 只记录最新 callback，并通过 `Taro.getCurrentInstance()` 解析当前页面实例。
2. 如果当前页面实例上的 CardModel / `tt` 未变化，`useCardTaro` 复用上一次构造的实例化 Taro；callback inline 也不会因函数身份变化反复触发 effect。
3. React commit 后进入 `useEffect` 阶段，OpenCard 才调用最新 callback，并把实例化后的 `taro` 传入。
4. callback 内可以安全执行 `taro.request`、`taro.login`、`taro.getStorageSync` 等副作用，也可以把 `taro` 写入 `useRef` 后触发一次 bootstrap。
5. callback 不会在当前 render 中同步产出可渲染数据；需要渲染的数据必须通过 `useState` / `useRef` + 幂等 bootstrap 写回，避免在 callback 中无条件反复 `setState`。
6. `useLoad((query, data) => ...)` 与 `useCardTaro` effect 的先后顺序不做保证；页面应把 `query/data` 和 `taro` 分别写入 ref，再用 `bootstrappedRef` 合并触发一次初始化。禁止在 `useLoad` 中直接 `void bootstrapCardData()`（此时 `taroRef` 可能尚未赋值）。
7. SAR 默认复用OpenCard SDK 的 `SarTrialMount` 与 `SarCard` 模板，初始化时序和实例归属见 [SAR 宿主源码索引](../sar/docs/card/card-source.md)。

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

### SAR 平台适配例外

仅 SAR 平台适配层的必要缺失能力允许同一卡原始 API 后备；owner、能力范围和绑定规则统一见 [SAR 宿主源码索引](../sar/docs/card/card-source.md)中的 `card-api.ts`。普通业务仍只使用 facade，所有代码禁止全局 tt。

## Card 实例 API（`CARD_INSTANCE_TARO_KEYS`）

下列 API 都依赖 CardModel / ComponentModel `tt`，通过 `useCardTaro((taro) => taro.xxx(...))` 获取；禁止 root `Taro.xxx`、具名导入、从 `Taro` 解构或全局 `tt.xxx`。普通业务不读原始 tt；SAR 适配层仅在上文限定的缺失能力场景使用原始 tt 后备，不能把已可用的 facade 方法改成原始调用。

- **语义** 列区分调用形态：
  - `promise`：TT/Card 侧由小型 Open Card promisifier 按 Taro 风格包装（保留 promise / callback / task 语义）。对应 manifest `MODEL_TT_PROMISIFY_KEYS`。
  - `直接`：直接绑定到当前 model `tt` 的函数，返回同步值。
  - `上下文工厂` / `链式` / `任务`：返回 chain / task / context 对象，不按 Promise 包装。

| 类别 | API | 语义 |
| --- | --- | --- |
| 网络 | `request` | promise |
| 网络 | `uploadFile` | promise |
| 网络 | `downloadFile` | promise |
| 存储 | `getStorage` | promise |
| 存储 | `getStorageSync` | 直接 |
| 存储 | `setStorage` | promise |
| 存储 | `setStorageSync` | 直接 |
| 存储 | `removeStorage` | promise |
| 存储 | `removeStorageSync` | 直接 |
| 存储 | `clearStorage` | promise |
| 存储 | `clearStorageSync` | 直接 |
| 存储 | `getStorageInfo` | promise |
| 存储 | `getStorageInfoSync` | 直接 |
| 系统/环境/设备 | `getSystemInfo` | promise |
| 系统/环境/设备 | `getSystemInfoSync` | 直接 |
| 系统/环境/设备 | `getDeviceInfoSync` | 直接 |
| 系统/环境/设备 | `getEnvInfoSync` | 直接 |
| 系统/环境/设备 | `getLaunchOptionsSync` | 直接 |
| 系统/环境/设备 | `getEnterOptionsSync` | 直接 |
| 图片 | `chooseImage` | promise |
| 图片 | `getImageInfo` | promise |
| 图片 | `previewImage` | promise |
| 图片 | `saveImageToPhotosAlbum` | promise |
| 视频/音频 | `chooseVideo` | promise |
| 视频/音频 | `chooseMedia` | promise |
| 视频/音频 | `saveVideoToPhotosAlbum` | promise |
| 视频/音频 | `createChannelVideoContext` | 上下文工厂 |
| 视频/音频 | `preloadChannelVideo` | promise |
| 视频/音频 | `createVideoContext` | 上下文工厂 |
| 视频/音频 | `createInnerAudioContext` | 上下文工厂 |
| 视频/音频 | `getBackgroundAudioManager` | 上下文工厂 |
| 位置 | `getLocation` | promise |
| 地图 | `createMapContext` | 上下文工厂 |
| 选择器/事件源 | `createSelectorQuery` | 链式 |
| 选择器/事件源 | `createEventSource` | 任务 |
| 鉴权/容器/跳转 | `login` | promise |
| 鉴权/容器/跳转 | `checkSession` | promise |
| 鉴权/容器/跳转 | `callContainer` | 直接 |
| 鉴权/容器/跳转 | `navigateToMiniProgram` | promise |
| 鉴权/容器/跳转 | `openSchema` | promise |
| 鉴权/容器/跳转 | `getSetting` | promise |
| 能力探测 | `canIUse` | 直接 |
| 云 | `createCloud` | 直接 |
| base64 | `arrayBufferToBase64` | 直接 |
| base64 | `base64ToArrayBuffer` | 直接 |

- **上下文工厂返回值**：`createMapContext`、`createVideoContext`、`createInnerAudioContext`、`getBackgroundAudioManager` 返回上下文对象，其 `MapContext.*` / `VideoContext.*` / `InnerAudioContext.*` / `BackgroundAudioManager.*` 方法挂在返回值类型上，**不是**顶层 `CARD_INSTANCE_TARO_KEYS`，不要当作 root 或独立 key 调用。
- **音频上下文**：创建 `createInnerAudioContext` 实例后默认显式设置 `audio.obeyMuteSwitch = false`（宿主默认 `true` 在手机开启静音开关时会无声），除非需求明确要求跟随系统静音开关。`onTimeUpdate` 按 SDK 契约监听通知，从上下文的 `currentTime` / `duration` 读取进度，不自行声明回调 payload。`play()` 后等待 `onPlay`，失败记录 `onError`，换源后忽略已销毁实例的事件。API 请求成功不等于音频可播放，仍需验证媒体 URL、宿主域名配置与实际播放事件。
- **ChannelVideo API**：`createChannelVideoContext(id)` 返回 `play()` / `pause()` / `stop()`；`preloadChannelVideo({ itemId, type })` 中 `type` 与组件 `itemIdType` 语义一致，数字 ID 配 `raw`、加密 token 配 `encrypted`。两者都必须通过 `useCardTaro` 的实例调用，不能从 root `Taro` 或具名导入调用。
- `createSelectorQuery`、`createEventSource` 与上述上下文工厂返回链式 / 任务 / 上下文对象，刻意保持「直接」绑定，不按 Promise 包装。在严格 TypeScript 下若 `taro.createSelectorQuery()` 返回值被推断为 `unknown`，可先显式标注轻量链式接口（`{ select(s: string): { boundingClientRect(): unknown }; exec(cb: (res: unknown[]) => void): void }`）再调用，避免 `pnpm verify` 报 `TS18046`。
- 业务 HTTP 请求统一走 `Network.request(taro, option)`（`@/network`），禁止在 services / pages 中直接 `taro.request`；登录鉴权、容器路由等由 network 收敛层内部处理。
- `Network.request` 的 `timeout` 取值范围为 `0～60000ms`；超出范围时在请求发出前返回参数错误。
- 使用默认或显式 JSON Content-Type 发送非 GET 请求且无业务参数时，请显式传 `data: {}`，例如 `Network.request(taro, { url: "/api/decision/flip", method: "POST", data: {} })`。非 JSON 请求按接口契约传参。
- **禁止**业务代码直接调用 `callContainer`；需要请求业务接口时一律走 `Network.request(taro, option)`。

### 跳转 API 语义边界

- `navigateToMiniProgram` 是小程序页面跳转 API，只用于跳转到抖音小程序页面；只要目标是小程序或小程序内页面，就使用 `navigateToMiniProgram`，不要把小程序 schema 交给 `openSchema`。
- `openSchema` 是抖音端内其他页面的 schema 跳转 API，不包含小程序页面跳转；目标不是小程序页面、且业务明确给出抖音端内 schema 时，才使用 `openSchema`。
- 两者都属于 Card 实例 API，必须在 `useCardTaro((taro) => { ... })` 的 callback 内通过实例化 `taro` 调用，不能使用 root `Taro.xxx`、具名导入、从 `Taro` 解构、`Taro.getCurrentInstance().tt` / `getCurrentInstance().tt` 或全局 `tt`。
- 小程序跳转统一从 `@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard` 导入 `navigateToMiniProgram`，并在 `useCardTaro` callback 内调用 `navigateToMiniProgram(taro, options)`。不要新增本地 `utils` 导航封装，也不要直接导入 root `Taro`。SDK 根据当前 `taro.getEnvInfoSync().microapp.envType` 映射 `production → current`、`development → latest`、`preview → preview`，未知值或 H5 不支持时回退 `current`；调用方通常只传 `path`、`extraData` 等业务参数，不传 `envVersion` 或当前工程的 `appId`，SDK 会用构建阶段注入的 `APP_ID` 填充默认值。只有明确跳转其他小程序时才传目标 `appId`。仅在用户明确要求卡内小程序跳转、`DESIGN.md` 记录已确认玩法需要特定卡内落地页入口，或业务需要跳转到宿主落地页入口未承载的其他小程序目标时调用。卡内落地页目标必须是本次工程中已存在的页面。

```ts
import { navigateToMiniProgram } from "@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard"

useCardTaro((taro) => {
  void navigateToMiniProgram(taro, {
    path: "pages/index/index",
  })
})
```
- 生成 `navigateToMiniProgram` 参数时通常省略 `appId`，由 SDK 使用构建阶段注入的 `APP_ID` 自动填充；只有明确跳转其他小程序时才填写该目标的 `appId`，不得臆造或从无关配置推导。SDK 仅在省略 `appId` 时填充默认值，显式字符串（包括空字符串）原样转发；不要用空字符串代替省略。默认 AppID 的来源与环境版本映射由 SDK 统一维护，业务代码不要读取 `process.env` / `import.meta.env` 或写占位符。
- 当已确定需要卡内小程序跳转，且目标落地页需要根据卡片上的用户选择或其他页面状态展示初始内容时，把双方约定的参数写进目标页面 `path` 的 query。例如选择值为 `A&B` 时，`path` 可写成 `pages/result/index?choiceId=A%26B`；代码中用 `encodeURIComponent(selectedChoiceId)` 编码动态参数值，已有 query 参数用 `&` 追加。当前工程内的落地页须用相同参数名读取、校验并初始化页面，参数缺失或无效时使用默认值；跳转其他小程序时按目标页已确认的参数约定传递，不臆造字段。URL 中不要放密码、手机号、验证码、登录凭证或 token。`extraData` 是独立参数，不能替代明确要求放在 `path` query 中的状态。
- `navigateToMiniProgram` 的 `path` 是目标小程序页面路径，不是抖音端内 schema；`openSchema` 的 `schema` 才填写 `snssdk1128://...` 等端内 schema。
- SDK 的 `navigateToMiniProgram` 捕获 `getEnvInfoSync` 的不支持异常并回退 `current`（H5 facade 可能暴露 `getEnvInfoSync` 但调用时抛 nonsupport）。

封闭域兴趣卡通过 `navigateToMiniProgram` 前往小程序落地页，且需求要求该页继续承载或展示同一张卡时，落地页必须渲染 `MiniappOpenCard`，指向当前 `OPEN_CARD_ID` 和真实卡片页面。不要把封闭域状态放进跳转 query、`initData` 或交给宿主转发；需要恢复 Feed 交互进度时才使用下文的 SDK 状态交接。开放域跳转保持原有实现，不因调用导航 API 自动添加 `MiniappOpenCard`。

### OpenCard 共享数据

`setOpenCardDataSync({ data: patch })` 写入对象，`getOpenCardDataSync()` 从返回值 `.data` 读取，原生读取不消费；两者只通过当前 Card 实例调用。使用前必读 [状态共享与落地页交接](state-sync.md)，核对封闭域前提、原生参数与 SDK 一次性交接的区别。

### Feed 交互状态交接到内嵌 OpenCard（按需）

已确认封闭域 Card，且需求明确要求 Feed 跳转后在落地页内嵌卡中保留并恢复用户在 Feed 中已作出的选择状态时，才按 [状态共享与落地页交接](state-sync.md) 实现：Feed 调用 SDK `navigateToMiniProgramWithOpenCardPageState`，同一 `OPEN_CARD_ID` 的落地页内嵌卡调用 `getOpenCardLandingPageState`。原生 API 只读写快照；一次性消费、版本与时效由 SDK 封装负责。参数、两侧示例、错误定位和验证方法统一见该 reference。

### 抖音视频播放页跳转

- 打开抖音视频播放页使用 `Button openType="navigateToVideoView"`，不是页面路由 API，也不是 `navigateToMiniProgram` / `openSchema`。组件属性和事件见 `components.md` 的 `Button` 小节。


### APP_ID

- OpenCard 前端的全局常量 `APP_ID` 由 SDK 的 `createOpenCardTaroConfig` 从环境变量注入；模板 `types/global.d.ts` 已通过 `@open-dy/vibecoding-sdk-opencard/types/opencard` 引入类型。业务代码直接使用，无需导入或重复 `declare`，不必为确认其存在搜索 SDK 内部实现。
- Feed JSON、平台工具等需要实际 AppID 字符串时，执行 `printf '%s' "$APP_ID"` 并复用本轮结果；`CardAppID` 对应 `$OPEN_CARD_ID`，两者不互相替代。取值为空时按身份缺失规则处理，不用示例值兜底。
- 只有实际出现相关类型或构建错误时，才检查项目的类型引用、SDK 构建配置和 `APP_ID` 环境变量。依赖缺失先处理安装；需要定位 SDK 文件时，按 `package.json` 的 `exports` 映射及声明文件的 `reference` 继续查找，不能把公开入口直接当成包内物理目录，也不能因一次 grep 无结果就补写声明。

### 小程序跳转预加载

仅当当前 OpenCard **页面**存在跳转调用（SDK 的 `navigateToMiniProgram(taro, …)` 或实例的 `taro.navigateToMiniProgram(`）时，才生成 `preloadMiniApp`。结构校验只扫 `opencard/src/pages`；SDK 封装内部实现不算。未使用跳转时不要补 `preloadMiniApp`。页面跳转优先走 SDK 封装。

- `appList` 使用当前 OpenCard 各个 `navigateToMiniProgram` 调用的实际目标 AppID：显式填写的调用使用其目标 `appId`，通过 SDK 跳转且省略 `appId` 的调用使用构建阶段注入的 `APP_ID`，直接实例调用则只取显式目标；空值不进入预加载列表，也不替换为默认值。重复值只保留首次出现的一项，不从其他位置推断或补造 AppID。
- 当前卡片实例必须同时到达 `useReady` 和首次 `useDidShow` 后才尝试，后到的生命周期回调负责触发。
- `preloadMiniApp` 是 opencard-taro 适配的 Card 实例 API：从 `@tarojs/taro` 导入 `useCardTaro`，通过 callback 提供的实例调用；它不是业务 SDK `@open-dy/vibecoding-sdk-opencard` 的具名导出，也不从 root Taro 调用。按下方示例补齐后执行 lint，无需搜索业务 SDK 的 `dist/` 或内部实现。
- 复用页面已有的 `taroRef.current`；调用前用 `typeof` 判断是否可用，不可用时直接返回。
- 只传 `{ appList }`，并隔离同步异常和异步拒绝。
- 预加载逻辑与原点击 handler 独立，禁止包装、提前执行或修改原 `navigateToMiniProgram`。

将上述去重后的 `appId` 写入组件外部的 `miniAppPreloadAppList`。下例用于 SDK 跳转省略 `appId`、目标为当前 `APP_ID` 的页面；其他跳转按实际目标生成数组。复用现有 ref 和 `useCardTaro` callback，不重复注册初始化逻辑；其余 Hook 放在组件顶层：

```tsx
import { useRef } from "react";
import { useCardTaro, useReady, useDidShow } from "@tarojs/taro";

// 组件外；APP_ID 由构建阶段注入，空值不预加载。
const miniAppPreloadAppList = [APP_ID].filter((id) => id.length > 0);

// 以下合并到页面组件内。
const taroRef = useRef<openCardTaro>();
const miniAppReadyRef = useRef(false);
const miniAppShownRef = useRef(false);
const miniAppPreloadAttemptedRef = useRef(false);

const tryPreloadMiniApps = () => {
  if (
    miniAppPreloadAttemptedRef.current ||
    !miniAppReadyRef.current ||
    !miniAppShownRef.current
  ) {
    return;
  }
  const taro = taroRef.current;
  if (!taro) return;
  miniAppPreloadAttemptedRef.current = true;
  if (miniAppPreloadAppList.length === 0) return;

  if (typeof taro?.preloadMiniApp !== "function") return;

  try {
    void Promise.resolve(
      taro.preloadMiniApp({ appList: miniAppPreloadAppList }),
    ).catch(() => undefined);
  } catch {
    // best-effort
  }
};

useCardTaro((taro) => {
  taroRef.current = taro;
  tryPreloadMiniApps();
});

useReady(() => {
  miniAppReadyRef.current = true;
  tryPreloadMiniApps();
});

useDidShow(() => {
  miniAppShownRef.current = true;
  tryPreloadMiniApps();
});
```

现有结构校验会在 `pnpm lint` 中阻塞缺少这段逻辑的生成结果。


## 禁用 API 与错误写法

- 路由、TabBar、设备、分享、支付、文件、AI、Worker、WXML、ext、ad、skyline、cloud(root)、alipay、qq、swan 等 manifest 未列出的能力默认不可用。
- 不要生成 `Taro.navigateTo` / `redirectTo` / `reLaunch` / `switchTab`、`tabBar` 配置或 TabBar 图标资源（兴趣卡为单页，无页面跳转）。
- `showLoading`、`hideLoading`、`setBackgroundColor` 不在 manifest 白名单内（闭合白名单，未列出即不可用），不要生成这些调用或类型。
- `useLaunch`、`useRouter`、`Taro.navigateTo`、`showToast`、`Taro.env`、`Taro.canIUseWebp`、`import { request } / { canIUse } / { env } from '@tarojs/taro'` 等都应在 TypeScript / lint 阶段失败。
- root `Taro.initPxTransform` / `Taro.pxTransform` 和 `Link`、`interceptors`、`options`、`Current`、`Behavior`、`Events`、`preload`、`history`、`requirePlugin`、`getApp`、`getAppInfo` 不属于 OpenCard 业务 API profile，不要从 `@tarojs/taro` 使用。
- 业务源码统一只写 `@tarojs/taro`，不要直接导入平台内部包或子路径。

**错误示例，禁止参考或复制到生成代码中**：这些是普通业务调用，或绕过已可用 facade 的写法；不属于上文 SAR 缺失能力后备。下面这些 API 必须通过 `useCardTaro`，不能从全局 Taro、具名导入、Taro 解构、`Taro.getCurrentInstance().tt` 或全局 `tt` 读取；每一行都表示不允许的写法。

```ts
// 错误写法：不要参考或复制本代码块。
import Taro, { request as taroRequest } from "@tarojs/taro";

Taro.request({ url: "/api/dy_card/data" });
Taro.uploadFile({ url: "/api/upload" });
Taro.downloadFile({ url: "/api/download" });
Taro.getStorage({ key: "demo" });
Taro.setStorage({ key: "demo", data: "value" });
Taro.removeStorage({ key: "demo" });
Taro.getStorageInfo();
Taro.getStorageInfoSync();
Taro.getStorageSync("demo");
Taro.setStorageSync("demo", "value");
Taro.removeStorageSync("demo");
Taro.login();
Taro.checkSession();
Taro.getSetting();
Taro.chooseImage();
Taro.chooseMedia();
Taro.previewImage({ urls: [] });
Taro.getLocation();
Taro.navigateToMiniProgram({ appId: "demo", envVersion });
Taro.createMapContext("map");
Taro.createVideoContext("video");
Taro.openSchema({ schema: "snssdk1128://" });
Taro.canIUse("request.object.method.GET");
Taro.arrayBufferToBase64(new ArrayBuffer(1));
Taro.base64ToArrayBuffer("AA==");
Taro.getEnvInfoSync();
Taro.getSystemInfoSync();
Taro.getSystemInfo();
Taro.createCloud({ envID: "test" });
Taro.createEventSource({ url: "/api/sse" });
Taro.createSelectorQuery();
taroRequest({ url: "/api/dy_card/data" });

const { request: rawRequest } = Taro;
rawRequest({ url: "/api/dy_card/data" });

const rawTt = Taro.getCurrentInstance().tt;
rawTt?.chooseImage({ count: 1 });
rawTt?.request({ url: "/api/dy_card/data" });

tt.request({ url: "/api/dy_card/data" });
tt.uploadFile({ url: "/api/upload" });
tt.downloadFile({ url: "/api/download" });
tt.createCloud({ envID: "test" });
```

生成代码时应改为：在组件顶层调用 `useCardTaro((taro) => { ... })` 获取实例化 `taro`，业务请求走 `Network.request(taro, option)`，其他页面实例能力用 `taro.xxx` 调用。

## 自查清单

- [ ] 普通业务只使用 manifest 四层内的 API；未生成 manifest 外的路由、TabBar、设备、分享、文件、AI、Worker 等能力。SAR 必要缺失能力的原始实例后备仅按上文例外核实，不推断平台支持。
- [ ] root `Taro.xxx` 只用 `SHARED_TARO_KEYS`、生命周期 Hook 和 `useCardTaro`；实例能力不从 root、具名导入、Taro 解构或全局 tt 调用，统一经 `useCardTaro` 传入封装；原始 tt 仅限下条 SAR 后备规则。
- [ ] SAR 原始 tt 后备只在平台适配层用于已确认缺失的必要方法，捕获同一卡实例且显式绑定，无全局 tt、无异常后无条件重试、无业务网络绕过；其余 API 仍通过 facade。
- [ ] `useCardTaro` 在组件顶层调用，副作用在其 callback 内执行；上下文工厂返回值的方法挂在返回对象上，没有当作顶层 key。
- [ ] 没有导入或调用 `useLaunch` / `useRouter`；初始化逻辑由 `useLoad` + `useCardTaro` + `tryBootstrapCardData()` 协调，确保 `loadData` 与 `taro` 均就绪后只执行一次。
- [ ] 业务代码按 TT / OpenCard 语义调用实例 API，没有为预览环境单独写 H5 降级 / 双端分支。
- [ ] 小程序目标（含小程序 schema）使用 `@open-dy/vibecoding-sdk-opencard/interest-card/runtime/opencard` 的 `navigateToMiniProgram(taro, options)`；没有新增本地 `utils` 导航封装，也没有从 root `Taro` 调用。`envVersion` 由 SDK 根据 `taro.getEnvInfoSync().microapp?.envType` 映射 `production → current`、`development → latest`、`preview → preview`，未知值回退 `current`；端内非小程序 schema 走 `openSchema`；默认 `appId` 由 SDK 使用构建阶段注入的 `APP_ID` 填充，只有明确跳转其他小程序时才显式传入目标 `appId`。
- [ ] 若落地页需要恢复卡片上的选择或其他页面状态，已按目标页的参数约定写入 `path` query，并编码动态参数值；当前工程内的落地页已读取、校验并处理缺失或无效参数；URL 未包含密码、手机号、验证码、登录凭证或 token。
- [ ] 当前 OpenCard 存在实际 `navigateToMiniProgram` 时，已将这些调用的实际非空目标 AppID（SDK 调用省略 `appId` 时取构建阶段注入的 `APP_ID`，显式空值不填充）按首次出现顺序去重，生成唯一 `{ appList }`，并在 `useReady` 与首次 `useDidShow` 均到达后，通过 `useCardTaro` 提供的同一 `taroRef`，以兼容性判断、实例级单次终态和错误隔离调用一次 `preloadMiniApp`；不存在该调用时未生成 `preloadMiniApp`。
- [ ] 业务 HTTP 请求走 `Network.request(taro, option)`，没有在 services / pages 中直接 `taro.request`。
- [ ] 没有 `showLoading` / `hideLoading` / `setBackgroundColor`、`Taro.env` / `canIUseWebp`、root `onError` / `offError` 族、`initPxTransform` / `pxTransform`、`Link` / `interceptors` / `options` / `Current` 等非 profile API。
- [ ] 没有直接导入平台内部包或子路径，统一 `@tarojs/taro`。
