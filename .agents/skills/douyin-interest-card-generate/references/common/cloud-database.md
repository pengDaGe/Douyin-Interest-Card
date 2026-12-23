# 云数据库规范

识别和说明数据库类型时读取下方映射；判断前端直连可行性时先读取客户端章节，读取能力说明不授权开库或切换数据库。仅当环境变量 `DATABASE_TYPE=cloud_database` 且已确认存库需求或涉及已有云数据库操作时执行初始化、读写与声明流程。`DATABASE_TYPE` 是 CodingAgent 选择存储实现的唯一依据；不要从 `MYSQL_*`、`DYC_CLOUD_DATABASE_URL`、已有目录或工具结果反推存储类型，也不要创建 `config/storage.json` 等第二判断源。

## 数据库类型映射与名称

`DATABASE_TYPE` 仅支持以下两个精确值，与平台持久化及初始化接口的 `db_type` 区分：

| `DATABASE_TYPE` | 存储实现 | `db_type` |
| --- | --- | --- |
| `mysql` | MySQL，按 `fullstack.md` 执行 | `rds_mysql` |
| `cloud_database` | 抖音云文档数据库，按本文件执行 | `dy_cloud` |

- MySQL 是关系型数据库，业务对象是 SQL 表、列和行，按 `fullstack.md` 使用 MySQL 连接、SQL 与迁移文件；即使由抖音云托管，也应向用户称为“抖音云 MySQL（关系型数据库）”。
- 本 Skill 中“云数据库”特指“抖音云云数据库（文档数据库）”，使用 collection（集合）和文档，通过云数据库 SDK 读写，DEV 用项目工具初始化、PROD 用 `cloud-database/` 声明部署。不能将其描述为 MySQL，也不能承诺执行 SQL 或 MySQL 迁库。
- `mysql` / `cloud_database` 是项目环境变量值，`rds_mysql` / `dy_cloud` 是平台接口类型值，不能混用。内外场、PPE 泳道与 DEV / PROD 表示访问或资源环境，不是数据库引擎。
- 两种数据库都支持持久化；不能声称只有 MySQL 能永久保存，或把文档数据库解释为本地 JSON、缓存、mock 或只能临时保存的数据。

## createCloud 与无服务端模式

- `cardData.serviceDomain` 始终按能力与数据域声明为 `open` 或 `closed`，前端和预览云数据库仍使用该字段；无业务服务只改变 `server_deploy_mode=none`、两域 Empty 和空路由，不把服务域写成 `none`。封闭域的数据库只读及数据隔离限制继续适用。
- 无服务端 `none` 模式允许调用 `tt.createCloud({ envID })`；OpenCard 按公开入口通过当前卡片实例的 `taro.createCloud(...)` 调用。这里的“创建”指初始化绑定已有 `envID` 的客户端对象，不会创建抖音云环境、云服务实例或 VeFaaS ServiceID，也不要求为这次调用申请或部署业务服务端。不要把能力文档中的“抖音云创建”理解为资源开通。
- 客户端对象初始化、数据库资源准备和业务服务端部署分别判断。调用 `createCloud` 不改变 `none`、两域 Empty 或服务域声明，也不证明云数据库已开通、权限已满足或返回对象支持 `database()`。
- 小程序客户端 `cloud.database()` 是官方已提供的数据库入口，按下一节接入；OpenCard 的返回对象是否支持它须独立核实，不能从 `createCloud` 推导。若实际使用 `callContainer` 调用业务服务端，仍按部署模式限制判断；H5 预览不支持某方法不能直接推断 TT / OpenCard 真机也不支持。不在前端使用 Node 服务端 SDK、服务端密钥或 Sandbox Context Ticket。

## 小程序客户端数据库入口

官方 [客户端接入指南](https://developer.open-douyin.com/docs/resource/zh-CN/developer/tools/cloud/develop-guide/cloud-database/client/guide) 明确支持小程序与小游戏前端读写云数据库：在 `tt.login` 成功后初始化 `tt.createCloud({ envID })`，再 `await cloud.database()` 获取数据库实例。仅访问数据库不要求业务 `serviceID`，不需要新增转发接口或部署业务服务端。`createCloud` 与 `database()` 的最低版本分别核对，不能用前者版本代替后者。

[客户端 SDK 支持范围](https://developer.open-douyin.com/docs/resource/zh-CN/developer/tools/cloud/api-reference/cloud-database/client/sdk)：小程序最低抖音版本 `25.4.0`、基础库 `2.87.0.0`；小游戏最低抖音版本 `25.7.0`、基础库 `2.88.0.0`。这些结论不证明 OpenCard 或 H5 支持。兴趣卡落地页运行在小程序时按小程序规则；纯 H5 单独核实。

以下展示官方原生调用顺序；`tt` 是目标小程序的原生对象，工程中通过已有公开 TT runtime 入口接入，不把这段直接复制到 OpenCard 或 H5。`envID` 按下方「客户端数据库环境选择」规则确定，`todos` 使用已准备并配置权限的真实集合：

```js
tt.login({
  success: async () => {
    try {
      const cloud = tt.createCloud({ envID });
      const db = await cloud.database();
      const result = await db.collection('todos').get();
      console.log('cloud database get success', result);
    } catch (error) {
      console.error('cloud database get fail', error);
    }
  },
  fail: (error) => console.error('login fail', error),
});
```

新增、修改、删除按官方客户端 SDK 的对应集合方法及业务权限实现，不借用服务端 SDK 写法。验收分别确认登录、目标版本、环境、集合权限及真实读写；登录或权限失败不能改成假数据或放宽权限。

**类型声明缺失不等于平台不支持**：本地 `.d.ts`、封装类型或能力索引没有 `database()` 时，先对照本节官方契约、实际安装包公开入口与目标宿主，区分声明遗漏、封装缺口、版本不满足和真实运行失败。已确认平台支持但类型遗漏时，只补与官方契约一致的最小局部类型或使用已公开的原生入口，不用 `any`、伪造方法或仅改类型冒充运行支持。未验证的端或方法记录具体未知项，不能仅据类型缺失宣称“前端不支持云数据库”并自动退回后端。

## 客户端数据库环境选择

先读 [运行环境与识别](runtime-environments.md)，按其三类环境表、前端入口和审核绑定规则选择 DEV / PROD；服务端判断示例也统一维护在那里。

- `DOUYIN_CLOUD_DEV_ENV_ID` 固定表示当前项目的 `dev_env_id`，`DOUYIN_CLOUD_ENV_ID` 固定表示 `prod_env_id`；两个值可能同时注入，主变量不会因开发构建自动变成 DEV。前端使用 SDK 已注入的同名常量，不在浏览器读取 Node 的 `process.env.APP_ENV`，不硬编码 EnvID。
- 预览的 `development-preview` 模式只切换数据库请求入口，不会自动替换调用方传入的 `envID`，初始化时必须按运行环境规则选对资源环境。环境无法确认、所选 ID 缺失、资源绑定不一致或数据库调用失败时，报错并停止本次数据库操作；禁止默认选 PROD、通过 DEV / PROD 候选列表或捕获“未绑定”错误跨环境重试，也不得放宽资源绑定校验。
- 此规则适用于小程序落地页和已核实支持数据库的 OpenCard 客户端；不改变 Agent 禁止通过工具或直连 SDK 写 PROD 的约束。

## 客户端登录与错误状态

卡面和落地页分别实现 `waiting-login` / `loading` / `ready` / `error` 状态。未登录不是数据库业务失败，不应在首屏显示“网络异常”或“暂时无法获取列表”；B 端显示“请先扫码登录”，原生端按宿主登录流程提示，登录成功后再加载。用户取消登录时保留登录提示，不自动循环请求。B 端工作台登录不能代替模拟器访问者登录。

小程序通过公开 TT runtime 调用 `tt.login`；OpenCard 必须使用 `useCardTaro` 回调提供的当前实例 `taro.login`，不读取全局 `tt` 或复制小程序回调签名。先按安装版本的公开类型和目标宿主核实登录与 `database()` 能力。以下 JavaScript 示例展示分端顺序，环境选择先按 `runtime-environments.md` 完成：

```js
class VisitorLoginError extends Error {
  constructor(cause) {
    super('请先登录');
    this.name = 'VisitorLoginError';
    this.cause = cause;
  }
}

async function requireVisitorLogin(login) {
  try {
    await login();
  } catch (cause) {
    throw new VisitorLoginError(cause);
  }
}

// 小程序落地页：runtime 是工程已公开的 TT runtime。
async function queryMiniappTodos(runtime, envID) {
  await requireVisitorLogin(() => new Promise((resolve, reject) => {
    runtime.login({ success: resolve, fail: reject });
  }));
  const cloud = runtime.createCloud({ envID });
  if (!cloud || typeof cloud.database !== 'function') {
    throw new Error('当前宿主的云数据库能力不可用');
  }
  const db = await cloud.database();
  return db.collection('todos').get();
}

// OpenCard：仅从 useCardTaro 回调保存当前实例后调用。
async function queryCardTodos(taro, envID) {
  await requireVisitorLogin(() => taro.login());
  const cloud = taro.createCloud({ envID });
  if (!cloud || typeof cloud.database !== 'function') {
    throw new Error('当前宿主的云数据库能力不可用');
  }
  const db = await cloud.database();
  return db.collection('todos').get();
}
```

`todos` 替换为已配置权限的真实业务集合；上述代码不创建集合、不生成身份、不覆盖 SDK 类型。TypeScript 工程按安装包公开类型消费；已证实仅声明遗漏时，按「类型声明缺失不等于平台不支持」补最小局部类型。

业务层捕获并分类错误，不用一个 `catch` 将所有失败写成列表加载失败：

| 证据 | 页面处理 | 后续操作 |
| --- | --- | --- |
| 登录失败／取消，或数据库代理返回身份缺失／失效的 `401 authentication` | `waiting-login`，提示先登录；取消时保留提示 | 按宿主登录流程恢复，成功后重载；核对扫码会话是否随请求携带 |
| 环境无法确认、ID 缺失，或 `403 resource_binding` | 配置错误态，提示预览环境配置异常 | 停止查询和写入，核对入口与实际 envID；不换库重试 |
| 数据库能力、集合、权限、网络或业务请求失败 | 对应错误态，给出可理解的提示 | 保留结构化错误与 requestId 供排查，不显示凭据或原始堆栈 |
| 成功返回真实空列表 | `ready`，展示业务空态 | 正常允许已授权的业务操作 |

`login` 成功只是前置条件，不能证明数据库请求的 Cookie、身份、环境绑定和集合权限均正确；代理仍返回鉴权失败时回到登录状态。新增、修改、删除也遵守登录与环境检查，登录身份切换后清除旧用户数据及相关数据库实例缓存再重载，避免继续显示上一用户列表。不要自行写 Cookie、伪造 OpenID 或关闭权限校验。

## 客户端业务验收

完成代码后先对照上述示例检查两端调用顺序，再用当前版本与实际登录身份验证。保留已有用例，分别记录以下结果：

| 验收项 | 通过标准 |
| --- | --- |
| 未登录进入预览 | 显示登录提示，不展示业务加载失败；不持续发起数据库查询／写入 |
| 登录后开发预览 | 卡面和落地页的真实请求 envID 均等于当前项目 DEV；记录实际入口和请求 ID |
| 真实业务读写 | 按需求完成查询、新增、修改、删除，校验响应及再次查询结果；新增使用数据库返回的真实记录 ID |
| 刷新持久化与用户隔离 | 刷新后数据保留；需要隔离时用两个真实登录用户验证各自的数据范围 |
| 环境异常 | 未知入口停止调用，绑定失败不跨 DEV / PROD 重试 |

`verify`、构建成功、页面标题／按钮可见只证明对应检查通过。错误态用例可验证失败处理，但不得通过把“加载失败”加入成功条件、删除读写断言或使用假数据来宣布业务通过。缺少有效登录、目标宿主或权限条件时，将相关项记为“未验证／阻塞”，不能记为成功；记录真实失败，优先修正实现，不以修改提示文案代替修复。

## 前端直连与服务端必要性

卡片或落地页需要动态数据，不代表必须生成业务服务端。满足以下条件时，优先由目标前端通过公开云数据库 SDK 直接查询、写入和刷新，不新增仅转发数据库请求的 server 接口：

- 项目已开通云数据库，或按存库需求和 `database-tools.md` 确认可开通；已有项目不得从 MySQL 切换。实际接入前完成开通并确认 `DATABASE_TYPE=cloud_database`，不能把“可以开通”当作已经可用。
- 分别核对落地页与 OpenCard 实际安装 SDK 的公开入口、文档、目标宿主支持及 DEV / PROD 访问方式。小程序落地页先按上节已确认的客户端契约判断；落地页支持不代表卡片支持，卡片端未确认也不能否定落地页直连。卡片可使用真实随包内容、落地页负责用户数据读写，但必须满足原需求；卡面确需实时数据或宿主分发前取数时另列该调用方的缺口。确认目标端确实缺少所需能力后回到 `server-requirements.md`，只有平台允许业务服务端时才保留或实现后端。
- 所需集合和索引真实存在，客户端权限满足实际查询与写入，用户身份及记录归属由平台鉴权和集合规则约束；不能只靠前端过滤用户 ID，也不能放宽为所有用户可写。客户端不得携带服务端密钥或 Sandbox Context Ticket。
- 业务可由前端交互与数据库规则完整实现，没有依赖可信服务端计算、服务端密钥、封闭域高敏 OpenAPI、外网代理、定时任务或宿主分发前必须取得的实时结果等额外服务端执行。

命中后按 `database-preflight.md` 预检，DEV 集合与权限由项目工具准备，PROD 仍按下文声明部署；前端运行时按已核实的 SDK 契约读写。Agent 不通过直连 SDK 写 PROD 的约束仍适用，不限制业务客户端按平台权限执行用户操作。前端直连仍是真实持久化业务，不能用本地 JSON、随机数据或假异步替代。

卡片与落地页、宿主预加载均无其他服务端依赖时，按 `server-artifacts.md` 使用 `none` 和两域 Empty 标记；数据库初始化与集合声明不会使业务服务端自动变为非空。任一条件无法确认或不满足时，记录实际缺口，回到 `server-requirements.md`；普通小程序沿用原服务端流程，兴趣卡只有平台允许时才保留所需服务端与鉴权。兴趣卡预期为 `none` 且无法完整直连时按其硬约束阻断，不自动回退后端，也不能为减少服务端而绕过权限或平台数据域。

## 初始化

- 首次开通的工具选择与参数统一见 [数据库工具调用](database-tools.md)。两种存储不能同时初始化，也不能在项目创建后切换。
- `DATABASE_TYPE` 缺失或不是 `mysql` / `cloud_database` 时立即停止数据库实现并报告配置错误，禁止默认回退 MySQL。
- `{{HasCalledDatabaseInitTool}}=true` 时不得重复开通；它只表示初始化工具是否调用过，不改变 `DATABASE_TYPE`。
- 云数据库不生成 SQL、MySQL repository、`server/sql/` 或 `init-mysql-db` 调用。初始化状态异常时按平台错误处理，不改启动脚本绕过。
- CLI 的 dev / verify 和生产启动可能统一进入 `server/scripts/init-mysql-db.js`；该入口先检查平台初始化错误，再按 `DATABASE_TYPE` 分流。`cloud_database` 跳过 MySQL 等待、依赖加载和 SQL 迁库，DEV 集合仍由下述工具初始化，PROD 仍由部署声明初始化。缺失类型但已调用初始化工具或已有 MySQL 配置、或类型为其他值时必须报配置错误，不能默认执行 MySQL。
- 续改存量云数据库工程时，启动前对照 `${SKILL_DIR}/templates/taro/server/scripts/init-mysql-db.js`，局部合并环境重载及类型分流逻辑，保留项目自定义迁移；确认实际入口包含 `DATABASE_TYPE` 后再重启开发服务。Skill 更新不会自动替换存量工程脚本，禁止通过删除错误检查、伪造 `MYSQL_*` 或重置初始化标记恢复预览。

## 写入与声明前预检

已确认云数据库存库需求后，新增或修改依赖 collection 的前端或服务端代码、调用下述 DEV 写工具、编写或修改 `cloud-database/` 声明，以及写入失败后的修复与重试之前，先读 `database-preflight.md`，用项目数据库只读查询工具的 `CloudDatabaseQuery` 分别预检 DEV 与 PROD 的集合、索引、字段和目标文档，再按其双环境逐项判断决定工具写入与声明。DEV 写入后的回读和发布后的回验不能代替写前预检。

## DEV 数据初始化

DEV 环境通过项目数据库工具完成真实初始化，禁止用本地 JSON 或 mock 代替工具结果：

1. 按上节预检 DEV 现状；仅当前工具不支持云数据库预检时，改用 `ListProjectDatabaseList` / `ListProjectDatabaseTables` 读取，并按预检规则记录无法确认的项。
2. 使用 `CreateProjectDatabaseTable` 创建 collection，并使用 `UpdateProjectDatabaseTableRule` 设置客户端权限。
3. 为实际查询、排序、更新和删除条件调用 `AddProjectDatabaseTableIndex` 建索引。
4. 使用 `InsertProjectDatabaseRow` 插入初始化数据，按下述“新增主键与重复提交”规则构造业务字段，不携带来源文档的 `_id`；再用 `QueryProjectDatabaseTableData` 回读核对。续改或重试前先查询目标数据，不重复插入已确认存在的初始化记录。

统一参数（只读预检工具的参数见 `database-preflight.md`）：

- `EnvType` 固定为 `DEV`，`DbType` 固定为 `dy_cloud`。
- 云数据库的 `DatabaseName` 传空字符串；collection 名放在 `TableName`。
- 工具写操作只允许 DEV；PROD 工具用于列表、概览、schema、查询和权限读取。需要创建线上 collection 或写入、修改、删除线上数据时，主动走下述 PROD 声明流程，不因工具只读而结束任务。
- 首次生产部署前 PROD 环境尚未创建。读取 PROD 前必须先调用 `GetProjectDatabaseOverview`；`Status` 以数字返回时按 `Ready`=1、`Initializing`=2、`Failed`=3、`NotExists`=4 对应。`Status=NotExists` 表示生产环境或云数据库资源尚未创建，是正常生命周期状态，不是空库、初始化失败或可重试错误。
- 收到 PROD 的 `Status=NotExists` 后不得继续调用其他 PROD 读接口，不得回退读取 DEV 冒充 PROD，也不得尝试用工具创建 PROD；继续生成下述 `cloud-database/` 声明，由首次生产部署负责创建并初始化 PROD。
- collection 名不能为空或重复，不能有首尾空白，不能是 `.` / `..`，不能包含 `/`、`\`、`$`、空字符，不能以 `system.` 开头。
- 权限只能选择 `all_read_creator_write`、`only_creator_read_write`、`all_read`、`no_read_write`；权限按 collection 设置。工具的 `Rule` 为数字时按 `all_read_creator_write`=1、`only_creator_read_write`=2、`all_read`=3、`no_read_write`=4 传值和解读，`0` 等其他值返回参数错误。新建 collection 默认是 `only_creator_read_write`（`Rule`=2）；需要其他权限时调用 `UpdateProjectDatabaseTableRule` 并用 `GetProjectDatabaseTableRule` 回读。更新失败时按此映射修正参数后重试，不能让 DEV 停在默认权限却在 PROD 声明另一种权限。
- 每个 collection 最多 20 个索引。索引名在同一 collection 内唯一，`keys` 非空，字段名非空且不重复，复合索引保留字段声明顺序。声明文件 `keys` 的排序只允许 `1` 或 `-1`；`AddProjectDatabaseTableIndex` 的 `Fields[].FieldSort` 不用 `1` / `-1`，而按 `Asc`=1、`Desc`=2 传值，传 `-1` 或 `0` 返回参数错误。
- 查询必须分页并设置小 `PageSize`；查询、排序、更新和删除尽量命中索引。Feed 分发接口仍遵守 `fullstack.md` 的轻量有界读取约束。

云数据库是文档数据库，不要为 `CreateProjectDatabaseTable` 虚构 MySQL 列定义；若当前工具 schema 仍要求 `Columns`，传空列表。业务文档结构由代码类型、初始化数据与回读结果共同约束；`GetProjectDatabaseTableSchema` 只根据第一条文档展示一级字段，不能替代业务类型定义。

## PROD 声明式建表与数据操作

线上结构与数据通过项目根目录 `cloud-database/manifest.json` 及配套 `collections/`、`indexes/`、`seeds/` 配置交付，由平台生产部署执行；Agent 不通过数据库工具或直连 SDK 写 PROD。首次生产部署负责创建 PROD 资源，后续发布也可执行新增集合、索引和数据变更；同名 collection、索引及已插入的同 ID seed 会跳过，不能靠修改已有声明覆盖线上结构或记录。

### 默认补齐代码依赖的 collection

已确认云数据库存库需求后，编写或修改数据库代码时，收集前端直连、开放域、封闭域及共享 repository 实际依赖的全部 collection，默认同步到 PROD 声明，不等待用户另行要求“线上建表”。即使本轮只读 collection，也需确保生产环境有对应集合。

1. 用预检的 `ListCollections`、`SampleFields`、`ListIndexes` 核对 DEV 与 PROD 的集合、业务字段及索引，用 `GetProjectDatabaseTableRule` 核对权限。当前工具不支持云数据库预检时，用 DEV 的 `ListProjectDatabaseTables`、`GetProjectDatabaseTableSchema` 读取；仍未读到索引时，结合已成功执行的 `AddProjectDatabaseTableIndex` 参数和代码查询条件补齐，不假称已读到配置。`ListIndexes` 返回的复合索引字段顺序不可靠，声明中的字段顺序以 `AddProjectDatabaseTableIndex` 实际参数和代码查询条件为准（见 `database-preflight.md`）。
2. 将代码所需集合加入 `manifest.json.collections` 和 `collections/*.json`，将所需索引写入 `indexes/*.json`，保留原声明并按集合名、索引名去重。DEV 缺少集合时先按 DEV 初始化流程创建、配置并回读；不要复制与本项目代码无关的集合。
3. 权限按已核实的 DEV 规则与业务访问要求声明，索引保持字段顺序、排序方向和唯一性；已有 PROD 同名集合或索引配置与目标不一致（以 PROD 预检结果为准）时说明差异，不能声称声明会修改它们。
4. 默认同步集合、权限和索引配置，不默认复制 DEV 用户数据；业务运行必需的初始化数据按已确认需求生成 seed。用户明确要求把指定 DEV 数据同步线上时，按下述数据操作流程执行。

### 识别并落实线上数据意图

结合当前请求及未撤销的历史需求，判断是否要求向线上新增、导入、同步、修改或删除数据，包括“把某用户 DEV 数据同步到线上”“让这些数据上线后可用”等表述。命中后主动准备声明文件，不只回复“工具不支持线上写入”，也不默认转交用户手动迁移。

1. 确定当前项目、目标 PROD、collection、操作、数据来源和精确记录范围。已明确的范围直接执行文件准备；仅在缺失信息会改变目标或数据范围时澄清，不将普通 DEV 调试自动视为全库同步。
2. DEV 同步时按用户指定字段和真实标识分页读取全部目标数据；核对 `has_more` 或分页总数，不用首条 schema、单页结果或 mock 代替数据。保留业务用户归属字段，不将 DEV `_id` 直接当作线上记录 ID。
3. 先读 PROD 概览；存在时按预检用 `QueryDocuments` 查询目标记录（`Documents` 含真实 `_id`），用真实线上 `_id` 区分新增、修改和删除，核对冲突。`NotExists` 时继续准备首次部署声明，不调用其余 PROD 读接口；不能把 DEV 记录冒充线上已有记录。
4. 将具体操作写入 `seeds/*.json`，同时补齐 manifest、collection 和所需索引引用。新增用 `insert`；修改用 `update`；删除用 `delete`。同步发现同一业务记录已存在时，按用户是否要求覆盖选择更新或跳过，不默认新增重复记录或扩大删除范围。
5. 校验 JSON、引用、目标 ID、记录数及字段变化，说明将在哪次生产发布生效。文件已生成只表示“待发布”，不能说线上数据已写入；发布仍走项目既有流程，用户已授权发布时继续执行，无发布授权时交付配置与待发布状态。
6. 发布后用 PROD 只读工具回读确认新增、修改或删除的实际结果；目标不存在会跳过，不能仅凭部署成功声称每条数据操作成功。

声明文件结构：

```text
cloud-database/
├── manifest.json
├── collections/
│   └── todos.json
├── indexes/
│   └── todos.json
└── seeds/
    └── todos.json
```

`manifest.json`：

```json
{
  "version": 1,
  "collections": ["todos"]
}
```

`collections/todos.json`：

```json
[
  {
    "collection": "todos",
    "rule": {
      "type": "all_read_creator_write"
    }
  }
]
```

`indexes/todos.json`：

```json
[
  {
    "collection": "todos",
    "name": "idx_user_status_created_at",
    "keys": {
      "userId": 1,
      "status": 1,
      "createdAt": -1
    },
    "unique": false
  }
]
```

`seeds/todos.json` 声明数据操作，以下为新增示例：

```json
[
  {
    "collection": "todos",
    "action_type": "insert",
    "_id": "1762819200000",
    "document": "{\"title\":\"示例待办\",\"status\":\"pending\"}"
  }
]
```

- `insert` 的外层 `_id` 必须是生成后固定在文件中的正数毫秒时间戳字符串，每条记录唯一；禁止空值、负数、零、小数、正号、前导零、`seed_id_` 前缀或超出 `int64`。平台实际落库 ID 为 `seed_id_<声明的 _id>`；续改同一新增声明保留 ID，重复发布会跳过，不通过换 ID 重复导入。
- `update`、`delete` 的外层 `_id` 使用 PROD 查询返回的完整真实 ID，不能套用新增时间戳规则、去掉 `seed_id_` 前缀或使用 DEV ID。两者目标不存在时跳过，不会自动新增。
- `insert`、`update` 的 `document` 必须是合法 JSON 对象的字符串形式；`delete` 无需 `document`。collection 必须已在本次 `manifest.json` 与 collection 配置中声明。
- `update` 只合并一级字段：未传字段保留，同名对象、数组或 `null` 整体覆盖，不做嵌套深合并。先读旧文档并生成符合用户意图的字段值，不用 `null` 伪装删除字段。
- `createdAt`、`updatedAt` 由系统写入，不生成占位符，不在 seed 中手工伪造。
- 新增集合与索引保持增量；数据操作按用户意图选择动作，不生成删除线上集合或索引的声明。更新、删除可能在后续发布再次执行，交付时检查历史 seed，避免旧变更覆盖后续业务数据；已核实执行完成且不应重放的变更从后续声明中移除，未发布或执行未确认的变更不得丢失。

已有线上记录的修改与删除示例（真实 ID 必须由 PROD 查询取得，不能直接复制示例）：

```json
[
  {
    "collection": "todos",
    "action_type": "update",
    "_id": "seed_id_1762819200000",
    "document": "{\"status\":\"done\"}"
  },
  {
    "collection": "todos",
    "action_type": "delete",
    "_id": "seed_id_1762819200001"
  }
]
```

### 声明文件轻量预检

`collections/`、`indexes/`、`seeds/` 下的每个 JSON 文件根节点都必须是数组；一个文件可以包含多个 collection，文件名不必与集合名一致。新增或续改时扫描三个目录的全部 `*.json`，按每项的 `collection` 检查引用，不能只看 manifest 或本轮新文件。已有文件包含目标集合时局部补齐，不再另建重复声明。

声明变更完成后、交付或生产发布前执行一次：

```bash
node "${SKILL_DIR}/scripts/check-cloud-database.mjs" "${APP_ROOT}"
```

脚本只读检查 JSON / BOM、数组结构、跨文件集合重复、同集合索引重名、manifest 与集合声明对齐、索引 / seed 集合引用及 `keys` / `document` 基本格式；错误定位到文件与数组项，修正后再继续。它不连接数据库，也不覆盖权限、数据范围及业务验收；没有 `cloud-database/` 时跳过。无需增加配置文件或把脚本接入业务启动链路。

## 新增主键与重复提交

以下规则适用于 DEV 工具插入和服务端 SDK 的普通业务新增，在云 DEV / PROD 运行时均遵守；不改变上文 PROD seed 的外层 `_id` 声明合同。

- 普通新增文档不传 `_id`，由数据库生成并从成功响应取得。按业务字段白名单构造 `collection.add(...)` 的数据；不要展开前端请求体、查询结果或已有文档后直接新增，避免把 `_id` 一并带入。业务标识使用独立字段（如 `roundId`），不复用数据库 `_id`。只有需求明确要求自定义主键时才保留自定义 `_id`，并保证同一 collection 内唯一及明确重复请求语义。
- 修改或删除已有记录使用查询返回的真实 `_id` 定位 `doc(id).update(...)` / 删除操作，不把原文档再次交给 `add(...)`。PROD seed 的外层 `_id` 按上文规则保留；它不是普通新增文档中的业务字段，不能因“不手传 `_id`”而删除或每次发布重新生成。
- 去掉 `_id` 不能防止同一业务记录重复落库。为同一次提交、同一局结算等业务动作保留稳定业务标识，仅在开始新动作时生成新标识；提交按钮、结算事件、effect 和自动重试共用一个写入入口，不能各自触发新增。前端在请求发出前同步设置提交中标记，拦截重复触发；确认成功后标记该动作已保存，不因重渲染再次提交。
- 业务要求“每个用户每局最多一条”等唯一性时，服务端按可信用户归属与业务标识查重，并按已核实的平台能力配置对应唯一索引；仅“先查再插”或前端按钮防重不能保证并发唯一。索引声明沿用上文 DEV 工具与 PROD 声明流程，不虚构 SDK 的 upsert / 幂等参数，也不为普通新增额外引入通用幂等系统。
- 用户资料等共享记录在单次请求入口只查询 / 初始化一次，再将结果传给统计、进度等下游服务；下游不各自调用 `ensureUserProfile` 重复新增。已有资料直接查询复用，不用每次 `add` 再捕获 E11000 作为正常读取方式；首次并发请求仍用可信用户标识的唯一索引及下述冲突核验处理，不用跨请求、跨用户的全局缓存代替。
- 请求超时或响应丢失时先按同一业务标识核实写入结果，再决定是否重试；不要换 `_id`、换业务标识或直接重放整个插入批次来绕过错误。批量插入失败时回读核对已写入范围，不能假定整批都未写入。
- 遇到 E11000 等重复键错误，先核实冲突字段、目标记录的用户归属和业务内容；只有确认是同一动作已经成功保存，才返回已有结果。不同记录的主键碰撞按冲突处理，不吞掉错误或覆盖他人记录。`305001` 是通用内部错误，不能仅凭该错误码认定重复提交或当作成功。

## 服务端代码调用

调用前先按 [运行环境与识别](runtime-environments.md) 确认三类环境及目标资源，再按下表准备 SDK 参数。服务端 SDK 使用平台注入的当前环境数据库上下文；云非线上与线上不通过业务代码传不同的 `envID` 或 `EnvType` 切库，这两个参数不能从客户端调用或数据库工具照搬到 `dySDK.database()`。

| 已确认的运行环境 | 数据库资源 | SDK 调用参数 |
| --- | --- | --- |
| Sandbox | DEV | `dySDK.database({ headers })`；从对应服务环境变量读取 Context Ticket，加入 `X-TT-CONTEXT-TICKET`，并按白名单透传当前请求的路由 Header |
| 抖音云非线上（含当前审核部署） | DEV | 不传 Sandbox Ticket；无白名单 Header 时调用 `dySDK.database()`，有时调用 `dySDK.database({ headers })`，仅透传白名单 Header |
| 抖音云线上 | PROD | 参数规则与云非线上相同，目标资源由线上服务的数据库上下文决定 |

SDK 调用链仍与 OpenAPI 一样，用精确的 `process.env.APP_ENV === 'DEV'` 判断 Sandbox Ticket 分支，其他值不补默认值或归一化；不要将资源类型 `CLOUD_ENV=DEV` 当作需要 Sandbox Ticket。若已确认的运行环境与此调用链判断冲突，停止并报告环境注入不一致，不自行改写环境变量、跨环境兜底或放宽绑定校验。不要从前端请求获取 Context Ticket。

固定使用 `@open-dy/node-server-sdk@1.3.0-beta.1`，服务端 `package.json` 中该依赖必须写为 `"1.3.0-beta.1"`，不使用 `^`、`~` 或 `latest`；已有工程使用其他版本时按下列命令更新依赖及锁文件。该版本提供 `dySDK.database({ headers })`；禁止降级到不支持自定义 headers 的版本，也不要直接请求 `DYC_CLOUD_DATABASE_URL` 或手写云数据库 HTTP 协议。

```bash
pnpm add --save-exact @open-dy/node-server-sdk@1.3.0-beta.1 --registry=https://registry.npmjs.org
```

```ts
import { dySDK } from '@open-dy/node-server-sdk'

type IncomingHeaders = Record<string, string | string[] | undefined>

const DATABASE_FORWARD_HEADERS = new Set([
  'x-tt-logid',
  'x-use-ppe',
  'x-tt-env',
  'x-tt-stress',
])

function getDatabaseHeaders(incomingHeaders: IncomingHeaders) {
  const headers: Record<string, string> = {}
  for (const [name, rawValue] of Object.entries(incomingHeaders)) {
    const normalizedName = name.toLowerCase()
    if (!DATABASE_FORWARD_HEADERS.has(normalizedName)) continue
    const value = Array.isArray(rawValue) ? rawValue[0] : rawValue
    if (value?.trim()) headers[normalizedName] = value
  }
  return headers
}

function getDatabase(
  domain: 'open' | 'closed',
  incomingHeaders: IncomingHeaders,
) {
  const headers = getDatabaseHeaders(incomingHeaders)
  const appEnv = process.env.APP_ENV
  if (appEnv !== 'DEV') {
    return Object.keys(headers).length > 0
      ? dySDK.database({ headers })
      : dySDK.database()
  }

  const ticket = {
    open: process.env.DY_CLOUD_CENTER_RUNTIME_TICKET,
    closed: process.env.CLOSED_DOMAIN_DY_CLOUD_CENTER_RUNTIME_TICKET,
  }[domain]
  if (!ticket?.trim()) throw new Error('missing cloud database context ticket')
  headers['X-TT-CONTEXT-TICKET'] = ticket
  return dySDK.database({ headers })
}

// server/ 开放域业务操作。
// requestHeaders 必须来自当前 Controller 的 @Headers()。
const database = getDatabase('open', requestHeaders)

const todos = database.collection('todos')
await todos.add({ title, status: 'pending', userId })
const result = await todos
  .where({ userId, status: 'pending' })
  .orderBy('createdAt', 'desc')
  .limit(20)
  .get()
await todos.doc(todoId).update({ status: 'done' })
```

`closed-domain-server/` 的数据库调用使用同一示例中的 `getDatabase('closed', requestHeaders)`，只执行有界读取：

```ts
const database = getDatabase('closed', requestHeaders)
const result = await database
  .collection('todos')
  .where({ userId, status: 'pending' })
  .limit(20)
  .get()
```

- 每次调用云数据库 SDK 时，默认从当前前端入站请求读取并透传 `x-tt-logid`、`x-use-ppe`、`x-tt-env`、`x-tt-stress`；缺失的 Header 不补默认值，不在后台任务中伪造。Header 名按大小写无关匹配，传给 SDK 时使用上述小写名称。
- 只允许透传上述固定白名单，禁止把前端请求 Header 整包传给 SDK，避免 Cookie、Authorization、用户凭证或其他无关信息进入云数据库调用。
- Sandbox 的两个 ticket 均由 ChatServer 注入：开放域 `server/` 使用 `DY_CLOUD_CENTER_RUNTIME_TICKET`，封闭域 `closed-domain-server/` 使用 `CLOSED_DOMAIN_DY_CLOUD_CENTER_RUNTIME_TICKET`，均以 `X-TT-CONTEXT-TICKET` header 原样传入 SDK。
- `domain` 按调用所在服务固定为 `open` 或 `closed`，不从请求参数、请求头或用户输入选择。对应 ticket 缺失时停止调用并报告缺失项，不使用另一域的 ticket 兜底，不共享携带另一域 ticket 的 SDK 实例。
- 封闭域云数据库保持只读，禁止新增、更新、删除和初始化数据；通过 SDK 读取，不套用 MySQL 的 SQL helper 或代理协议。
- 每次业务操作创建 SDK 实例时读取当前环境变量；ticket 更新后需确保服务进程加载最新环境。ticket 不写业务源码或 Git、不返回前端、不记录日志。续改存量工程时同步更新 ticket 获取与 SDK 传递方式。
- 非 `DEV` 使用平台默认调用链，不读取或传入沙盒 ticket；入站请求实际携带白名单 Header 时使用 `dySDK.database({ headers })` 透传，否则使用 `dySDK.database()`。
- Sandbox 的 `DYC_CLOUD_DATABASE_URL` 由平台注入，抖音云 DEV / PROD 使用 SDK 默认域名。业务代码不得硬编码、拼接或覆盖该地址。
- 本节 Node SDK 只在服务端使用，Controller 负责参数校验，数据库调用放在独立 service / repository。符合“前端直连与服务端必要性”的分支使用目标端的公开客户端 SDK；不符合时前端通过项目 server 业务接口访问。
- 所有查询设置有界 `limit`，动态条件做类型、长度、枚举或范围校验；不要把用户输入直接用作 collection 名、字段名、排序字段或操作符。

## 验收

- 分别验证 Sandbox 双域 Ticket、抖音云 DEV / PROD 无 Ticket 调用及白名单 Header 透传；云 DEV 不得因缺少 Sandbox Ticket 被拒绝。
- DEV：回读 collection、权限、索引和初始化数据；再调用真实业务接口验证新增与查询结果。
- 涉及共享资料初始化时，针对一个代表性汇总请求检查调用链：已有资料不新增，首次缺失最多尝试新增一次，下游复用结果；无需逐接口扩展检查。
- 普通新增：确认 SDK / DEV 工具的新增文档不含 `_id`；检查快速重复点击、重复结算事件、成功后重渲染和超时重试，同一业务动作不重复保存。业务要求并发唯一时同时检查唯一索引及冲突处理，不能仅凭一次新增成功宣称防重通过。
- PROD：声明有变更时执行上述轻量预检；确认代码依赖的 collection 均已声明，并与 DEV 工具核实的权限、索引对齐；另核对各 action 的目标 ID、范围和记录数，不通过工具直接写线上。
- 线上数据意图：指定 DEV 数据同步、线上新增、修改、删除均应产出对应声明；普通代码依赖只同步配置，不默认复制用户数据。发布后只读回验；未发布、目标不存在或未回验时明确实际状态。
- 交付说明必须包含实际 `DATABASE_TYPE`、初始化工具是否调用、DEV / PROD 预检结果与未知项、DEV 工具结果、PROD 声明文件、数据操作范围、发布与回验状态和未验证项。
