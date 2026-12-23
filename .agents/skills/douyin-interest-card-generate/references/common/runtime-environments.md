# 运行环境与识别

小程序、兴趣卡及其落地页统一区分沙盒、抖音云非线上、抖音云线上三类环境。当前 AI Coding 审核部署属于抖音云非线上；审核身份与 DEV / PROD 资源类型分别判断。涉及环境分流、数据库资源选择、预览或部署问题时先读取本文件。

## 服务端三类环境

读取当前服务进程的 `CLOUD_ENV` 和 `APP_ENV`，按表中顺序判断。`CLOUD_ENV` 是抖音云平台注入的系统变量：生产实例为 `PROD`，开发实例为 `DEV`，普通业务配置不能覆写。

| 条件 | 环境 | 数据库资源 |
| --- | --- | --- |
| `CLOUD_ENV === 'PROD'` | 抖音云线上 | PROD |
| `CLOUD_ENV === 'DEV'` | 抖音云非线上，含部署测试和当前 AI Coding 审核部署 | DEV |
| `CLOUD_ENV` 缺失或为空且 `APP_ENV === 'DEV'` | 沙盒 | DEV |
| 其他组合 | 无法确认环境 | 报配置错误并停止依赖环境的操作 |

```ts
function getRuntimeEnvironment(): 'sandbox' | 'cloud-dev' | 'cloud-prod' {
  const cloudEnv = process.env.CLOUD_ENV?.trim()
  if (cloudEnv === 'PROD') return 'cloud-prod'
  if (cloudEnv === 'DEV') return 'cloud-dev'
  if (!cloudEnv && process.env.APP_ENV === 'DEV') return 'sandbox'
  throw new Error('unknown runtime environment')
}
```

- 合法、非空的 `CLOUD_ENV` 优先；非法值不能回退成沙盒。不把值转成大写，也不为缺失值补 `PROD`。
- `APP_ENV` 在抖音云中可能是火山环境名称；`APP_ENV !== 'DEV'` 不能证明线上。`NODE_ENV=production`、内外场、PPE、是否真机或扫码也不能代替上述判断。
- 上例用于识别运行环境与数据库资源类型，不替换 SDK 已有调用链。OpenAPI 保持现有云 / 非云判断，不增加线上 / 非线上分流；Sandbox Ticket 按对应能力 reference 的规则处理。
- DEV / PROD 是资源类型，不能证明具体 AppID、EnvID、数据库是否已开通或权限是否满足。环境不明、绑定不一致或调用失败时停止，不跨 DEV / PROD 自动兜底。

## 入口、服务与版本

| 入口 | 运行端 | 服务环境 | 数据库资源 | 加载版本 |
| --- | --- | --- | --- | --- |
| B 端工作台开发预览 | Web／模拟器 | 沙盒 | DEV | 当前开发预览构建 |
| C 端开发真机预览 | 抖音客户端 | 沙盒 | DEV | 开发预览构建 |
| 部署测试 | 抖音客户端／测试预览宿主 | 抖音云非线上 | DEV | 所选版本的测试产物 |
| 当前 AI Coding 审核部署／对应审核预览 | 审核宿主 | 抖音云非线上 | DEV（审核目标应用） | 对应审核版本 |
| 正式发布 | 抖音客户端／正式宿主 | 抖音云线上 | PROD | 已发布版本 |

共用 DEV 类型不代表共用应用、服务、数据库或代码版本；DEV 与 PROD 数据不会随发布自动同步。`none` 模式下没有业务服务端，仍按实际客户端入口选择资源，不能因表中列出服务环境就新增业务服务端。

## 前端如何判断

- 前端无法直接读取服务端的 `CLOUD_ENV`；使用平台实际预览／发布入口及目标宿主提供的信息。CodingAgent 当前执行在沙盒，不代表生成代码发布后仍运行在沙盒，不能将当前值固化到所有产物。
- 原项目 B 端开发预览、C 端开发真机预览和抖音云部署测试使用 `DOUYIN_CLOUD_DEV_ENV_ID`；原项目正式发布使用 `DOUYIN_CLOUD_ENV_ID`。两个常量分别提供原项目 DEV / PROD 资源 ID，不是当前运行环境标识；前端数据库接入与绑定约束见 [云数据库规范](cloud-database.md#客户端数据库环境选择)。
- `getEnvInfoSync().microapp.envType === 'development'` 只覆盖部分开发场景，不能将其他值一律判为线上。Web、真机、扫码或 `preview` 单独出现也不足以确定资源环境；缺少入口证据时报告无法确认，不猜测或跨环境重试。

## 客户端环境选择实现

先确定入口，再选资源。将选择函数放在项目公共模块中，卡面与落地页复用同一规则；两端获取宿主信息的适配分别实现。不要直接复制服务端变量判断，也不要写 `envType === 'production' ? PROD : DEV`。

按以下顺序收集证据：

1. 核对是否为平台绑定的审核入口；审核使用审核目标 EnvID，不混入原项目 DEV / PROD 候选。
2. B 端原项目开发预览：检查当前浏览器文档的真实 URL。已有代理路径 `/api/apps/open_ai_coding_chat_server/aio_fe/<conversationID>/preview/`、`card_preview/` 是开发预览证据，优先于宿主的 `envType`。宿主在此入口返回 `production` 仍使用 DEV。审核版本须按上一项处理；仅有域名、`web-devtools` 或 URL 中任意 `preview` 字符串不构成证据。
3. 原生开发真机预览、部署测试、正式发布：核对当前宿主公开信息与平台实际加载的构建／部署版本，确认对应入口后传给选择函数。`envType` 可参与核对，但不能单独作为完整判断。不要把 Agent 当前在沙盒或编译时 `NODE_ENV=production` 固化为所有产物的入口。
4. 当前文档为 `blob:`、无法读取预览文档路径或宿主缺少所需信息时，使用已核实的宿主／平台入口信息；不要无条件读取跨域父页面、把任意 referrer 当作开发入口，或凭未知信号默认选 DEV / PROD。无法确认时报告缺口并停止数据库调用。

下例是可复用的资源选择函数。`entry` 是项目适配层根据上述实际证据得到的结果，不是新增平台变量，也不能在所有构建中硬编码成 `development-preview`。

```ts
type ClientEntry = 'development-preview' | 'cloud-dev' | 'cloud-prod' | 'review'

function chooseClientDatabaseEnvID(
  entry: ClientEntry | undefined,
  ids: { dev: string; prod: string; review?: string },
): string {
  let envID: string | undefined
  switch (entry) {
    case 'development-preview':
    case 'cloud-dev':
      envID = ids.dev
      break
    case 'cloud-prod':
      envID = ids.prod
      break
    case 'review':
      envID = ids.review
      break
    default:
      throw new Error('无法确认数据库运行入口')
  }
  if (!envID?.trim()) throw new Error('当前入口的云数据库环境未配置')
  return envID
}

// 只判断已确认属于原项目开发预览的浏览器文档路径。
function isProjectDevelopmentPreviewPath(pathname: string): boolean {
  return /^\/api\/apps\/open_ai_coding_chat_server\/aio_fe\/[^/]+\/(?:preview|card_preview)(?:\/|$)/.test(pathname)
}
```

调用时 `ids.dev` / `ids.prod` 分别使用 SDK 已注入的 `DOUYIN_CLOUD_DEV_ENV_ID` / `DOUYIN_CLOUD_ENV_ID`；`ids.review` 只传平台已绑定的审核目标 ID。环境信息冲突时先核对入口：已确认原项目开发预览与 `envType=production` 的组合按 DEV 处理，其他未解释的冲突停止调用。上述路径函数不识别原生客户端或审核身份，不得用它的 `false` 结果推导线上。

生成或续改后，分别审阅卡面和落地页的 `createCloud` 实参及环境选择函数；如果仍存在仅凭 `production` 选 PROD、未知值回退、捕获错误换库或固定 DEV 的逻辑，先修正再验收。实际请求参数验证见 [客户端业务验收](cloud-database.md#客户端业务验收)。

## 审核环境如何识别

- **服务端**：`CLOUD_ENV=DEV` 无法区分普通开发与审核。当前 AI Coding 审核查询将 `Audit` 映射到审核目标应用的开发环境；是否属于审核部署，以平台审核部署记录及返回的审核 AppID / EnvID / ServiceID、对应版本为准。不能仅凭 `DEV`、变量名包含 `AUDIT` 或请求方自报审核身份判定。
- **特定前端审核预览入口**：现有 SDK 结合 `getSystemInfoSync().platform === 'web-devtools'` 与 `getLaunchOptionsSync().refererInfo.extraData.version === 'audit'` 判断该审核预览入口。只在宿主实际提供这些信号时使用，不扩展为所有审核端的通用判定，也不作为服务端授权依据。
- **资源绑定**：审核是 DEV 类型，但审核目标应用的 EnvID 不保证等于原项目的 `dev_env_id`。审核客户端使用平台返回并绑定的目标 AppID / EnvID；不能把 `AUDIT_DOUYIN_CLOUD_ENV_ID` 加入原项目数据库的自动兜底候选。
- **能力边界**：现有通用服务端变量没有独立审核标识。业务若必须在运行时区分审核与普通开发，而无法获取可信部署信息，应报告标识缺口；不要自行使用未注入的 `APP_DEPLOY_STAGE` 等变量，也不要为数据库 DEV / PROD 选择新增审核分支。

## 验证与排障

- 证据对应同一入口、应用、服务、部署版本和时间点；记录实际 `CLOUD_ENV` / `APP_ENV`、目标资源类型及审核部署关联，不记录凭据。当前沙盒日志或进程时间不能证明测试、审核或线上实例已修复。
- 项目数据库工具的 `EnvType` 是本次查询目标，与 Agent 当前环境分开；当前在沙盒不代表可以省略 PROD 只读预检。按 [数据库预检](database-preflight.md) 执行。
- 工作台登录不等于模拟器访问者登录；B 端需要访问者身份时使用模拟器扫码登录。抖音登录态也不等于 OAuth、隐私或业务能力授权，不伪造身份或授权后数据。
