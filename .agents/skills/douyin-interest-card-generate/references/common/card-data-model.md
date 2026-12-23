# CardDataModel（兴趣卡 / OpenCard）

本 reference 定义 **CardDataModel** 通用架构：**TypeScript 类型驱动**、统一数据模型渲染、读写分离。**仅适用于兴趣卡**（`opencard/` 子应用）；**不包含**具体业务字段（投票、问答等由项目 types 自行定义）。

**进入条件（必须同时满足）**：

1. 已按 `${SKILL_DIR}/references/opencard/opencard.md` **完整进入**兴趣卡流程（`opencard/` 已初始化或补装，卡片 UI 在 `opencard/src/`）；
2. **涉及服务端接口**（如 `/api/dy_card/data` 或 mutation）。

**不适用范围**：兴趣卡落地页主应用其它业务域（按 `microapp.md` + `fullstack.md` 实现）。兴趣卡渲染数据以本文件 + `opencard/card-data/types.ts` 为准。

## 与 opencard 的关系

| 场景 | 读本文件时机 | 渲染消费方 |
| --- | --- | --- |
| 兴趣卡 + 服务端接口 | 判定涉及服务端接口后**立即**读取 | `opencard/src/` 通过 `resolveCardData()`（stateData → userInitialData → network） |

**优先级**：在 opencard 场景中为 **P0.5**，高于 `taro-dsl.md` 的业务数据部分，低于 `opencard.md` 的目录/命令边界。与 `fullstack.md` 冲突时，本文件优先约束 **兴趣卡读模型**；mutation、DB、LLM 等仍遵循 `fullstack.md`。

## 核心原则

**游戏模拟边界**：SAR 本局模拟不受下述服务端全态 payload 限制，具体边界见 `${SKILL_DIR}/references/sar/sargame.md`；真实业务数据仍遵循本文件。

1. **统一数据模型渲染**：卡片上所有可见业务内容都符合 **CardDataModel**。下文接口与 network 兜底要求适用于有业务服务的项目。纯前端按 [服务端产物](server-artifacts.md) 使用 `stateData → userInitialData → 随包数据`，不请求 `/api/dy_card/data`；符合前端直连云数据库条件时，额外通过公开客户端 SDK 读取真实数据并映射为同一模型，不受本文服务端 mutation 接口要求约束。
2. **全态 payload**：`CardData.views` 覆盖卡片全部交互态的基础渲染字段，包括点击、展开和切换后展示的区块。对实时性要求高的字段按下文「分发接口与实时取数」处理。
3. **写读分离**：提交、投票、保存等 mutation 走独立 `POST/PUT /api/...`，**禁止**在 mutation 响应里返回 UI 渲染字段。
4. **类型先行**：先定 `opencard/card-data/types.ts`，再写 server / opencard；禁止先写页面再反推结构。视频条目等业务类型写在 `types.ts`（`@/services/card-data` 会 re-export 该文件全部类型）。不要手写一份不同路径的重复类型。
5. **真实数据与状态**：`buildCardData()` 成功时返回完整 CardData；默认值只补静态配置或明确标注的演示内容，不伪造接口结果。空数据与失败分别呈现 Empty / Error；前端按类型消费，不另做运行时 schema 校验。
   `verify` 等探测若因缺少接口所需的运行时身份或有效凭证而失败，不等于用户没有匹配结果；不得为了通过校验将该失败包装成 `success: true` 的空 CardData。保留鉴权失败并报告带合法运行时身份的真实链路尚未验证；只有真实数据读取成功且结果为空或无匹配时才呈现 Empty。
6. **保持真实数据来源**：有业务服务时，前端按服务端读模型切换视图，不用本地文案、统计或模板冒充接口及 AI 结果；已按 `server-requirements.md` 确认的随包内容与本地计算可在前端实现，并保持同一 CardDataModel 与状态流。

## 规范文件与目录

目标项目根目录 `APP_ROOT` 通常为 `/workspace/project/card-app`：

```text
APP_ROOT/
├── feed/
│   └── feed-card.json           # 平台配置；业务字段须映射到 types/views
├── server/
│   └── src/card-data/           # dy_card/data 模块
│       ├── card-data.types.ts   # 与 opencard/card-data/types.ts 同步
│       └── card-data.service.ts # buildCardData() 返回 CardData
└── opencard/
    ├── card-data/
    │   └── types.ts             # TypeScript 类型（SSOT）
    └── src/services/card-data.ts    # resolveCardData() / fetchCardData()
```

模板初始化后，`--with opencard` 或 `install-opencard.sh` 会注入独立 `opencard/` 项目（内置 `opencard/card-data/`）、选定服务域的 `src/card-data/` 并在对应 `app.module.ts` 注册 `CardDataModule`；生成业务时**扩展 types 中的 views**，不要绕过规范目录另起类型。

## 类型设计规范

### 平台外层响应壳（固定）

```ts
interface DyCardApiResponse {
  success: boolean;
  data: string; // 成功时 JSON.stringify(CardData)
  message?: string; // 失败时提供可展示原因
}
```

- 路由：`ALL /api/dy_card/data`
- Controller：`@Controller('api')` + `@All('dy_card/data')`
- 成功响应为 HTTP 200；正式实现放在独立业务 Module，不堆在 `app.controller.ts`。数据库依赖未就绪/失败的 HTTP 503 是例外，原样抛给框架，优先于本节响应壳约定；`@HttpCode(200)` 只约束正常返回。

### 内层 CardData 通用结构

每个项目的 `opencard/card-data/types.ts` 必须至少包含以下语义（字段名可扩展，但语义不可缺）：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `contractVersion` | string | 版本标识，便于演进 |
| `displayMode` | string | 服务端判定的初始展示视图 ID |
| `views` | Record<string, …> | **全部视图**的渲染数据；key = 视图 ID |
| `userState` | object? | 服务端已知用户态 |
| `meta` | object? | 元信息 |

设计约束：

1. **`views` 必须覆盖 PRD 中所有「点击/切换后才会出现」的 UI 区块的基础渲染字段**；实时字段可以在页面单独获取。
2. `displayMode` 的值必须是 `views` 的 key 之一。
3. 点击、展开和切换视图默认复用 `views`，不另建重复的渲染接口；实时字段按「分发接口与实时取数」处理。
4. 若平台 `feed/feed-card.json` 存在 `DataSchema`，兴趣卡将其字段映射进 `views` 的具体 view 类型，不得遗漏 required 字段。

扩展业务时在 `types.ts` 中为每个 view 定义 interface，例如：

```ts
interface InitialViewPayload {
  title: string;
}

interface AfterActionViewPayload {
  /* ... */
}

interface CardDataViews {
  initial: InitialViewPayload;
  'after-action': AfterActionViewPayload;
}

interface CardData {
  contractVersion: string;
  displayMode: string;
  views: CardDataViews;
}
```

模板里的 `initial` / `expanded` 仅为示例 view 名，业务可自定（如 `pending` / `result`）。

### 多交互态建模（生成前必做）

| 视图 ID | 触发条件 | 包含 UI 区块 |
| --- | --- | --- |
| `initial` | 首屏 | … |
| `after-action` | 用户完成某操作后 | … |

## 标准生成 SOP

**顺序不可颠倒**：

1. 读取本文件 + `opencard.md` + `fullstack.md`
2. 梳理视图清单（含所有交互后可见区块）
3. 更新 `opencard/card-data/types.ts`，并同步选定服务域的 `src/card-data/card-data.types.ts`（open → `server/`，closed → `closed-domain-server/`）
4. **Server**：扩展 `CardDataService.buildCardData()` 返回完整 CardData，保留空结果与失败状态；mutation 仅写库
5. **Opencard**：首次进入用 `resolveCardData()` 消费（优先 onLoad 注入的 stateData / userInitialData），无本地数据时 `fetchCardData()` 兜底。仅切换已有视图或更新本地状态时，无需额外请求。mutation 成功后如需刷新基础 CardData，可调用 `fetchCardData()`，不要重新消费旧 `loadData`；需保证数据时效时，按「分发接口与实时取数」选用独立查询。
6. 验收：复杂需求 `pnpm verify`（见 `fullstack.md`）；涉及接口时联调 `/api/dy_card/data`

## 服务端规范

**部署约束**：`pack` 始终生成开放域 `server/` 产物；封闭域有业务（`closedDomainServerFileEmpty=false`）时要求对应 manifest 并追加封闭域服务包，明确为空时跳过。旧配置缺少该标记时，按 `serviceDomain=closed` 与 manifest 保留兼容。无服务端即使声明 `closed` 也不因域值创建业务服务包。CardDataModule 随实际业务服务发布，对应类型与 `opencard/card-data/types.ts` 保持同步。

### `dy_card/data` Service

1. 读取 Header（`x-tt-openid`、`x-dy-delegatetoken` 等，按业务需要）
2. 有业务时组装真实完整 `CardData`（含全部 `views`）；无业务的默认入口保留注册并返回 `{ __noServer: true }`，不提供示例文案。接入真实业务后将对应域 Empty 显式写 `false`，不能用默认响应替代业务结果或下游失败。
3. 成功才返回 `{ success: true, data: JSON.stringify(payload) }`。使用模板的异步 `buildDyCardResponse()`，先 `await buildCardData()` 再序列化；发生 Nest HTTP 503 时原样抛出，保留 `DATABASE_INITIALIZING` / `DATABASE_INITIALIZATION_FAILED` 与状态码。其他失败保留 `success: false` 与错误信息，前端不得仅凭 `data` 非空判成功。
   扩展 catch、controller、filter/interceptor 时保留 503 分支；不能用默认卡片、演示数据、空 views 或 `source: fallback` 把数据库错误包装成成功，也不能为通过 verify 探测吞错。卡片可展示明确的准备中/失败状态并重试，但这些状态不是成功业务数据。共享卡片模块不导入开放域初始化守卫；封闭域只透传自己产生的可重试异常，不启动迁库。
4. 按 `fullstack.md`「业务结果与异常处理」区分成功、空结果和失败。真实查询成功但资料为空时，由 CardData 表达 Empty / 资料待完善状态；缺身份、鉴权或下游失败时直接组装既有失败响应及可展示原因，不先抛通用 Error 再 catch 回失败。禁止把 SDK 失败先压成 `null`，再用 `if (!value) throw new Error(...)` 混同资料为空与调用失败。

### 分发接口与实时取数

- `/api/dy_card/data` 是 Feed 分发关键路径，**Feed 分发链路调用该接口的超时为 2 秒**，不代表页面请求的固定超时。同步链路只做有明确上限的轻量读取和组装，优先消费预计算结果或缓存；重查询、同步聚合、批处理等不要放进该接口。按 `fullstack.md` 的要求检查完整调用链。
- **端上会缓存接口返回结果**。把 CardData 当作可缓存的渲染快照；重新请求 `/api/dy_card/data` 也不能视为实时性保证。
- 数据确实需要在查看或操作时保持最新时，可以由页面按需额外调用对应服务域的独立服务端查询接口，只获取需要及时更新的字段。基础 CardData 继续按原优先级加载；独立查询不阻塞卡片基础渲染，也不改变原有鉴权和服务域约束。

### Mutation 接口

- 路径：`POST /api/[module]/[action]`（**不是** `dy_card/data`）
- 只做：参数校验 → 写 DB → 返回 `{ success: boolean }`
- **禁止**返回 UI 渲染字段

## Opencard 前端规范

### Card 数据获取优先级（必须遵守）

平台在 Card 生命周期中向开发者注入数据；基础 CardData 加载**禁止**跳过本地数据直接请求 network。独立实时字段查询按「分发接口与实时取数」处理，不改变基础 CardData 的加载优先级。

| 优先级 | 来源 | 说明 |
| --- | --- | --- |
| 1 | `stateData` | 宿主可选注入的恢复数据，从 `onLoad(query, data)` 的 `data.stateData` 读取；缺失时继续后续优先级，不假定存在业务可调用的保存 Hook |
| 2 | `userInitialData` | 服务端预取的用户数据。基础库启动时在 `onLoad` 时机通过 `data.userInitialData` 传给开发者（字段名与平台一致，含 `Inital` 拼写） |
| 3 | 安装时选定的数据源 | 上述均无有效 CardData 且没有无服务端标记时，有业务服务请求 `ALL /api/dy_card/data`（`fetchCardData()`）；`none` 读取随包数据 |

无服务端的网关 / FaaS 默认响应统一为 HTTP 200、`{"success":true,"data":"{\"__noServer\":true}"}`。`data` 必须保留 JSON 字符串，解析后顶层 `__noServer === true` 表示没有业务服务，不是业务 CardData，也不是普通业务空结果。按上述优先级先消费有效 `stateData`；遇到标记时停止后续网络兜底，只允许安装为 `none` 的随包数据源继续渲染，没有随包数据则结束 Loading 并展示 Empty。直接接口响应也按相同规则解析。

旧 `{}`、缺失、非法 JSON、`__noServer: false` 或字符串 `"true"` 均不声明无服务端，沿用原有兜底。保留正常 CardData 的 `contractVersion` / `views` 契约，业务数据不得占用 `__noServer`。续改旧项目时局部同步 `card-data.ts`、对应 `card-data-source.ts` 和页面 Empty 状态；仅改 TCC 不会更新已发布前端，旧包仍可能补发一次请求。

```js
// Card 原生 onLoad 签名（平台）
onLoad(query, data) {
  const { stateData, userInitialData } = data
}
```

Taro React 页面通过 `useLoad((...args) => { const query = args[0]; const data = args[1]; ... })` 读取 onLoad 第二参（Taro 类型仅声明单参，Card 宿主会传 `query, data`）；再与 `useCardTaro` 配合，通过 `tryBootstrapCardData()` 在 `loadData` 与 `taro` 均就绪时调用 `resolveCardData(taro, loadData)`（只 bootstrap 一次，详见 `douyin-interest-card-capability` Skill 的 `references/opencard/runtime.md` 推荐写法）。

### 本地交互进度持久化

当前 OpenCard SDK 没有公开 `onSaveState` / `useSaveState`；不要声明、导入或挂载这些接口，也不要用类型断言绕过检查。宿主传入的 `stateData` 是可选的初始化数据，不代表业务代码有对应的保存 Hook。CardData 仍按上述优先级读取；答案、题号等本地交互进度单独保存，不替代服务端 CardData 或 mutation。

- 在组件顶层调用 `useCardTaro((taro) => { taroRef.current = taro; ... })` 获取当前卡片实例；用该实例的 `getStorage` / `setStorage`，不使用 root Taro、全局 `tt` 或具名 storage 导入。
- 实例就绪后先读取进度。key 按卡片和题集版本隔离；恢复前校验答案、题号和题集匹配。首次进入、缓存缺失或无效时从第一题开始；读取失败需区分缺失和真实错误，后者展示重试，不静默覆盖旧进度。
- 初始化读取完成前禁止写入或作答，避免默认进度覆盖缓存。每次确认答案时保存可序列化的完整进度，等待写入成功后再进入下一题；串行写入并阻止重复提交，失败保留当前题并允许重试。不要等销毁/卸载时才异步保存。
- 完成态也需恢复；「再测一次」须重置持久化进度，不能只清 React state。动态题集须保留题集标识/版本及恢复所需数据，不能把旧答案套到新生成的题目。

#### 示例：退出后继续答题

以下仅示意固定题集的单选进度，不规定业务题量、选项或 UI。组件内 `questions`、`storageKey` 在本次挂载期间保持不变；key 由业务卡片标识和题集版本组成。题目内容仍从 CardData 消费。多选等题型按自身契约校验。

```tsx
import { useRef, useState } from 'react';
import { useCardTaro } from '@tarojs/taro';
import type Taro from '@tarojs/taro';

type Progress = { answers: string[]; nextIndex: number };

function isProgress(value: unknown, options: readonly (readonly string[])[]): value is Progress {
  if (!value || typeof value !== 'object') return false;
  const progress = value as Partial<Progress>;
  return Array.isArray(progress.answers)
    && Number.isInteger(progress.nextIndex)
    && progress.nextIndex === progress.answers.length
    && progress.answers.length <= options.length
    && progress.answers.every((answer, index) => options[index].includes(answer));
}

function useQuizProgress(storageKey: string, options: readonly (readonly string[])[]) {
  const taroRef = useRef<Taro.openCard.InstanceTaro>();
  const loadingRef = useRef(false);
  const writingRef = useRef(false);
  const [progress, setProgress] = useState<Progress>({ answers: [], nextIndex: 0 });
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function restore() {
    const taro = taroRef.current;
    if (!taro || loadingRef.current) return;
    loadingRef.current = true;
    setError('');
    try {
      const { data } = await taro.getStorage({ key: storageKey });
      setProgress(isProgress(data, options) ? data : { answers: [], nextIndex: 0 });
      setReady(true);
    } catch (reason) {
      const failure = reason as { errNo?: number; errMsg?: unknown } | null;
      const missingMessage = typeof failure?.errMsg === 'string'
        && /^(?:getStorage:fail )?data not found(?:$|,\s*key\s*==)/.test(failure.errMsg);
      if (failure?.errNo === 100401 || missingMessage) {
        setProgress({ answers: [], nextIndex: 0 });
        setReady(true);
      } else {
        setError('进度读取失败，请重试');
      }
    } finally {
      loadingRef.current = false;
    }
  }

  useCardTaro((taro) => {
    taroRef.current = taro;
    void restore();
  });

  async function save(next: Progress) {
    const taro = taroRef.current;
    if (!taro || !ready || writingRef.current || !isProgress(next, options)) return;
    writingRef.current = true;
    setSaving(true);
    setError('');
    try {
      await taro.setStorage({ key: storageKey, data: next });
      setProgress(next);
    } catch {
      setError('进度保存失败，请重试');
    } finally {
      writingRef.current = false;
      setSaving(false);
    }
  }

  return { progress, ready, saving, error, restore, save };
}
```

缺失错误包括能力指南的 `api/get-storage.md` 中的 100401，以及明确的 `data not found` 返回；预览环境可能返回 `errNo: 21101`、`getStorage:fail data not found, key == ...`，不能只精确匹配无 key 的文案，也不能仅凭 21101 将所有错误当作缺失。其他读取异常仍展示重试，不写入默认进度。作答控件在 `!ready || saving` 时禁用；确认答案时调用 `save({ answers: [...progress.answers, answer], nextIndex: progress.nextIndex + 1 })`；`nextIndex === options.length` 展示结果；重测调用 `save({ answers: [], nextIndex: 0 })`。只在未就绪且读取失败时展示恢复重试入口。

验收分别使用未写入过的 key、已有有效进度和真实读取错误：首开能进入首题并保存，重新进入能恢复进度，读取故障保留错误与重试且不覆盖缓存；不能只在已有缓存下验证首屏。

### 读封装

- 统一入口：`resolveCardData(taro, loadData?): Promise<CardData | null>` — stateData → userInitialData → network
- 网络兜底：`fetchCardData(taro): Promise<CardData | null>` — 经 `Network.request` 请求 `/api/dy_card/data`；失败向页面传递可展示错误，不只记日志或返回 null 掩盖原因
- 类型从 `opencard/card-data/types.ts` 导入
- 页面基础渲染读取 `cardData.views[activeViewId]`；按需取得的实时字段只更新对应区块，mutation 不消费 UI 字段

## 反模式（禁止）

| 反模式 | 正确做法 |
| --- | --- |
| 为点击后的视图重复请求已有数据 | 复用 `views`；有独立实时需求时按「分发接口与实时取数」处理 |
| mutation 返回 UI 字段 | mutation 只写库 |
| 前端拼 AI 文案/统计 | 必须来自 `CardData.views` |
| 用 fixtures / 默认 mock 冒充查询结果 | 保留真实结果、Empty / Error；演示数据须明确标注 |
| 数据库 503 被 catch 后返回 HTTP 200 / 成功 fallback 卡片 | 保留并抛出 503；前端显示准备中/失败并允许重试 |
| 在 `app.controller.ts` 堆 dy_card/data | 独立 `card-data` module |

## 验收清单

- [ ] 已读本 reference
- [ ] 存在数据库初始化依赖时，未完成和失败均经过最终卡片接口验证为 503；普通错误为失败，未以 fallback 冒充成功
- [ ] `types.ts` 覆盖全部交互态 views，且与 `server/.../card-data.types.ts` 同步
- [ ] `ALL /api/dy_card/data` 在独立 Module 注册，`buildCardData()` 返回完整 CardData
- [ ] 复杂需求 `pnpm verify` 通过（见 `fullstack.md`）
- [ ] opencard 使用 `resolveCardData()`（stateData → userInitialData → network）；mutation 不返回渲染数据
