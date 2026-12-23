# 数据库只读预检

已确认存库需求后，agent 在开发阶段写库或生成数据库变更前，先用项目数据库只读查询工具分别读取 DEV 与 PROD 的真实状态，再据此决定代码、SQL 或云数据库声明。MySQL 与云数据库共用下方公共流程；读完公共部分后，只读当前 `DATABASE_TYPE` 对应的章节。类型判定与说明口径见 [数据库工具调用](database-tools.md)。无库任务跳过。

## 何时预检

| `DATABASE_TYPE` | 执行前需要预检的操作 |
| --- | --- |
| `mysql` | 新增或修改数据库接口；编写、修改或执行 DDL / DML：建库建表、字段/索引变更、INSERT/UPDATE/DELETE、seed、导入/回填、ORM 写入与迁库脚本；手动 init、会迁库的 verify、失败修复和重试 |
| `cloud_database` | 新增或修改依赖 collection 的服务端代码；调用 DEV 写工具创建 collection、修改权限、建索引或新增/修改/删除文档；编写或修改 `cloud-database/` 的 collection、索引与 seed 声明；写入失败后的修复和重试 |

以上工具调用属于 agent 开发/调试阶段，不要求每次用户 CRUD 请求预检，也不得加入服务启动器、后台 worker 或业务运行时代码。PROD 始终只读预检；本流程不增加写库、破坏性操作或放宽权限的授权，封闭域继续只读。

## 先发现工具，再查询和决定改动

1. 先检查当前可用工具的名称和描述，找到项目数据库只读查询工具 `query_project_database_sql_*`（对应 `QueryProjectDatabaseSQL`）。若当前平台提供工具搜索/发现或延迟加载能力，未找到时先用“项目数据库只读 SQL”“QueryProjectDatabaseSQL”或 `query_project_database_sql` 搜索并加载，再判断是否缺失；不能仅因首屏清单未出现或名称后缀变化就直接记为不可用。按实际工具说明传参，不把工具 ID、RPC 名或记忆中的完整名称当作可执行工具名。记录发现的工具名或搜索无结果/无搜索能力的事实；配置中有工具 ID 不等于当前可调用。
2. 同一工具按 `DATABASE_TYPE` 二选一传参：`mysql` 传 `SQL`；`cloud_database` 传 `CloudDatabaseQuery`，`SQL` 传空字符串。`CloudDatabaseQuery` 只用于云数据库查询，MySQL 请求不带该字段。工具名含 `sql` 不代表项目使用 MySQL，也不按工具报错或查询结果切换数据库类型。
3. 在计划中单列“DEV 只读预检”和“PROD 只读预检”，标明本轮操作与涉及的对象（MySQL 为库表、字段/索引、业务键或 WHERE 范围；云数据库为 collection、索引、业务字段、业务键或筛选条件）。补齐下文的会话/项目身份后，对两侧同一对象实际发起查询，保留返回证据。**工具可调用且身份参数齐全时，必须先查再写，不能只写“未知”记录就继续编写或执行写操作；实例尚未可见或首次发布前 PROD 尚未创建时，按下文生命周期分支处理（MySQL 见“按资源生命周期处理实例不存在”，云数据库见“环境与资源状态”）。** 读取本文件、资源开通、看到 `MYSQL_*` 或 `DYC_CLOUD_DATABASE_URL`、执行 DEV 的 `pnpm verify` 或 DEV 写入后的回读都不算预检完成。
4. 根据结果确定实体字段/类型、Repository 参数和过滤条件，再编写所需 DDL、DML、迁移、seed、DEV 工具写入或 `cloud-database/` 声明。agent 在 DEV 实际执行写操作前，核对该批操作已被本轮预检覆盖并已记入证据文件；执行既有脚本、init、会迁库的 verify 或重试 DEV 工具写入也不能绕过这一步。具体查询内容见对应章节，初始化或声明是否可省略按该章节的双环境逐项判断执行。
5. 同一轮、同一项目/目标环境与同一批操作已有成功、完整且相关状态未变化的证据时可以复用，不必为每条 INSERT、每个文档或每批导入重复查询。切换项目/目标、增加字段/索引/业务键范围，或相关写入已发生、执行部分失败、准备改变重试方案时，补查受影响的对象；不把之前的“工具不可用”当作本轮后续写操作一直免查的理由。首次发布前已取得“PROD 尚未创建”证据时复用该生命周期状态，发布后再补查 PROD。

生命周期分支之外，工具未找到、必填身份缺失或调用失败时，记录实际发现过程、缺失项或错误码/LogID，结果标为未知。可恢复的失败可缩小查询范围并有限重试；不无限等待、不伪造结果。资源就绪、身份补齐或工具恢复后，在下一次相关写操作前补查。仍未知时，不推断存在/缺失，不执行依赖这些未知事实的写库，也不据此删减迁移或声明；保留历史 SQL 与声明，继续不依赖这些事实的代码并说明未完成项。

## 先标明执行环境与查询环境

- 从当前会话/沙盒上下文读取 `APP_ENV`，只将它记为 **agent 当前执行环境**；缺失记为“未知”。本地 `MYSQL_*`、`DYC_CLOUD_DATABASE_URL` 只说明当前运行连接，不证明 PROD 的状态。
- 每次调用前明确说明“当前执行环境为 X，本次查询 `EnvType=PROD`（或 `DEV`）”。`EnvType` 是本次查询目标，必须显式传入；不能因 `APP_ENV=DEV` 就把 PROD 预检改成 DEV，也不能把 `APP_ENV=PROD` 当作 PROD 预检完成。
- 结果只能归入该次请求的 `ProjectId + EnvType` 与查询对象（MySQL 为 `DatabaseName`，云数据库为 collection）；若返回包含环境/项目标识，需与请求核对，不一致记为未知并重新确认。不要假设工具必然返回环境字段；没有时保留请求的明确环境标签。切换项目、环境或本轮结构/seed 需求变化后，重新查询相关对象。

编写 SQL / ORM 写入代码、云数据库写入或声明，以及执行写操作前，将本轮证据保存在 `APP_ROOT/.tmp/database-preflight.md`。工程目录已存在时，在本批第一个写工具调用或写库命令之前写入该批操作的 DEV/PROD 预检结果，执行后再补记写入结果，不能等全部写完再一次补写；工程尚未创建时先记入会话，创建后补齐。按 DEV/PROD 分开记录 `DATABASE_TYPE`、当前 `APP_ENV`、`APP_KEY`、`ConversationId`、实际工具名、请求的 `EnvType`、查询对象（MySQL 为库表/业务键；云数据库为 `Action`、collection、筛选字段与操作符）、调用时间及调用 ID/LogID（未提供记“未提供”）、结果摘要、拟保留/新增的 SQL 或声明文件，以及“查询事实 → 代码/SQL/声明决策”；复用证据时注明其调用与覆盖范围。结果明确区分“成功且存在”“成功且不存在”“PROD 尚未创建（首次发布后创建）”“未知（未查/失败/资源未就绪）”；不保存凭据或业务数据正文。

## 公共入参与结果

| 入参 | 使用规则 |
| --- | --- |
| `ConversationId` | 从当前会话上下文取得；缺失时先补齐，不猜 ID |
| `ProjectId` | 从当前会话与项目上下文的 `APP_KEY` 字段取得，即 `ProjectId = APP_KEY`；校验与 `ConversationId` 的归属关系，`APP_KEY` 缺失时先补齐，不猜 ID |
| `EnvType` | 分别显式传 `DEV`、`PROD`，记录本轮涉及的同一对象；两侧证据不相互兜底，首次发布前 PROD 尚未创建按生命周期分支记录并在发布后补查 |
| `MaxRows` | 默认 200，范围 1～1000；优先查询相关对象、业务唯一键和有索引的范围，避免全量拉取 |
| `TimeoutMs` | 默认值以工具 Schema 为准（接口定义默认 3000），范围 1～30000，计时包含归属校验与连接获取；超时先缩小查询范围，确需时显式调大，遵守工具实际外层时限，不把调大此值当作修复工具层超时 |

按 `Columns` 顺序解码 `Rows` 中对应位置的单元格 `Value`，保留 NULL：未设置 `Value` 为 NULL，`""` 为空字符串。`Truncated=true` 表示结果不完整，改用有界条件、聚合/计数或分批查询，不能把样本当全量。只有调用成功后，空 `Rows` 才能作为无匹配数据；首次发布前 PROD 尚未创建按生命周期分支记录；工具缺失、权限失败、超时、资源未就绪及已发布 PROD 的查询失败均属于未知，不能推断缺表、缺集合或缺数据，也不能据此生成补库 SQL 或声明。

查询快照只用于设计代码、迁移与声明；不能替代部署时的幂等检查，也不能证明 DDL / 导入耗时。

## MySQL

| 入参 | 使用规则 |
| --- | --- |
| `DatabaseName` | 按当前项目约定；未知时省略，通过 `SHOW DATABASES` / `information_schema` 定位 |
| `SQL` / `SQLParams` | 每次一条只读 `SELECT`、`SHOW`、`DESCRIBE`、`EXPLAIN`；动态值走 `?` 与字符串参数数组，禁止多语句、写入、锁定读、`EXPLAIN ANALYZE`；只用常用内置函数，不用存储函数、优化器提示或变量赋值 |
| `CloudDatabaseQuery` | 不传：省略整个字段，不用 `{}`、`null` 或 `Action=0` 等对象占位；工具 Schema 列出该参数不代表必须填写 |

MySQL 查询返回参数错误（如 `401001`）且信息含 `SQL and SQLParams must be empty when CloudDatabaseQuery is set` 时，是本次实际请求带上了 `CloudDatabaseQuery`，与 SQL 写法、超时和实例状态无关：核对实际入参，删去该字段后重试一次；不改写 SQL、不调大 `TimeoutMs`、不反复重试，也不据此改用云数据库查询。删去后仍报同一错误，说明工具层在补该字段，记录实际工具名、请求入参与 LogID 并按工具异常上报，相关结果记为未知。

| 准备进行的操作 | 先做的只读查询 | 结果如何影响代码 / SQL |
| --- | --- | --- |
| 建库建表、字段/索引变更 | 用 `SHOW DATABASES` / `SHOW TABLES` 或 `information_schema` 确认存在性；存在时读取 `SHOW CREATE TABLE` / `SHOW INDEX` | 按真实字段类型、默认值、约束与索引定义设计代码；只对已确认差异新增迁移，保留另一侧所需的基础建表与依赖链 |
| INSERT、seed、导入/回填及对应 ORM 代码 | 先查表结构、主键/唯一键，再按目标业务键有界 SELECT，核对存在记录和目标值 | 确定字段映射、去重/幂等方式及需写入的数据；表非空不能替代逐项检查，不因 DEV 已有数据删掉 PROD seed |
| UPDATE、DELETE 及对应 ORM 代码 | 核对表结构、相关索引和用户/租户归属；用拟使用的 WHERE 做有界 SELECT，必要时在有索引的范围内统计数量 | 按已确认的业务键、归属与影响范围生成参数化条件；开发时未知的运行时参数只设计约束，不编造目标记录或扩大写入范围 |
| 手动迁库、init/verify、失败修复与重试 | 先读待执行 SQL/脚本和已有预检，补查缺失证据及可能部分成功的相关对象 | 明确保留、追加或重试哪些操作后再执行；不能见到缺表/重复键错误就直接补库、删数据或盲目重跑 |

先读相关表的 `SHOW CREATE TABLE` / `SHOW INDEX`，核对字段类型、默认值、主键和唯一键；seed 按业务键检查是否存在及是否符合目标值。仅为实际差异新增迁移，不改历史 `CREATE TABLE` 补字段。

每轮新增或修改表结构、索引、seed / 导入，或准备省略某项重复初始化时，重新做该项相关 DEV 和 PROD 预检；首次发布前 PROD 尚未创建按下文生命周期分支处理，不反复查尚未创建的实例；此前的表存在性查询不能证明索引或目标数据已存在，DEV 事后数量验收也不能替代两侧本轮的逐项检查。

### 按资源生命周期处理实例不存在

- DEV 刚调用开通工具后，查询返回“数据库实例不存在”或资源尚未就绪时，按 [MySQL 实例就绪与首次发布](database-tools.md#mysql-实例就绪与首次发布) 规则有界等待后补查，不立即判定开通失败、不重复开通、不把失败当空库生成补库 SQL。等待期间继续不依赖真实连接的代码；DEV 实际写库、init / verify 和数据库接口验收前仍须取得成功且覆盖本轮操作的 DEV 预检证据。
- 首次生产发布前，`EnvType=PROD` 的只读 SQL 工具明确返回“数据库实例不存在”时，记录为“PROD 尚未创建（首次发布后创建）”。不等待或反复查询 PROD，不当作空 `Rows`、查询失败或未知，不阻塞项目生成及 DEV 预检通过后的开发验收。依据 DEV 真实结构和已确认业务模型生成或保留完整幂等 schema、迁移和 seed，由首次发布创建 PROD 实例并通过服务初始化执行；不能因 DEV 已有结构或数据省略 PROD 初始化，也不能虚构线上已有数据去修改或删除。发布后资源就绪时用 PROD 只读工具补验，补验前不宣称 PROD 已初始化。

### 逐项判断能否跳过重复初始化

**只有 DEV 和 PROD 均预检成功，且明确确认同一初始化项在两侧都已存在并符合本轮目标，agent 才能考虑省略该项重复初始化。** 表、列、索引和数据分别判断；一项通过不能代表整张表或整份 SQL 均可跳过。该条件约束生成阶段的省略决定，不能仅根据当前执行环境、任一侧查询或历史验收结果作决定。

- 表/列：核对本轮需要的字段、类型、默认值及约束；表存在不等于结构完整。
- 索引：核对索引列、顺序、唯一性等定义；表存在、索引同名或另一侧有索引都不足以确认满足目标。
- 数据：按本轮业务键逐项核对记录及目标值；表非空、总行数相同、部分样本存在或截断结果，不能证明所需数据完整。

| DEV 对同一初始化项的证据 | PROD 对同一初始化项的证据 | SQL 处理 |
| --- | --- | --- |
| 存在且符合目标 | 存在且符合目标 | 才可考虑省略该项重复初始化或不新增重复 SQL；仍保留历史 SQL 与完整重放顺序 |
| 本轮已成功预检 | PROD 尚未创建（首次发布后创建） | 继续生成和 DEV 验收；按 DEV 真实结构与业务模型保留或补齐完整幂等建表、迁移与 seed，首次发布执行，发布后只读补验 |
| 存在且符合目标 | 缺失 | 不可整体跳过；保留或补齐 PROD 所需的幂等建表、建索引或数据初始化，并随服务发布 |
| 缺失 | 存在且符合目标 | 不可整体跳过；保留或补齐 DEV 所需的初始化，同一份 SQL 在两侧分别幂等执行 |
| 缺失 | 缺失 | 按需求新增幂等初始化，保持结构在数据之前 |
| 任一侧定义或数据值不符合目标 | 另一侧任意已知状态 | 不视为已完成；分别记录差异并生成所需增量迁移或数据修正 |
| 任一侧未知 | 未查询、工具不可用、失败或证据不完整 | 不可据此跳过；不推断存在/缺失，不根据未知事实生成补库或删减迁移；保留历史文件并说明预检未完成 |

“DEV 有表、PROD 无表”时，新工程必须交付 `CREATE DATABASE IF NOT EXISTS`、`CREATE TABLE IF NOT EXISTS` 及后续所需迁移；已有工程复用其对应文件，不重复造文件。若两侧字段不一致，单靠 `CREATE TABLE IF NOT EXISTS` 不能升级已存在的表，必须另加增量迁移。seed 也按各自环境的业务唯一键检查，不能因 DEV 已有数据就省略 PROD 初始化脚本。

预检快照只用于设计迁移，**不能编译成“此表已存在”的常量、提前写入 `completedFiles`、给 PROD 加跳过分支，或删除/清空 SQL**。同一份 SQL 在每个目标环境由 worker 用该环境的真实连接独立执行幂等判断；本地 DEV 已迁库不等于 PROD 已迁库。普通结构必须排在依赖它的数据文件之前，并保留进发布产物。运行时的幂等无操作仅基于当前目标库的真实状态：例如 DEV 已有表时 `CREATE TABLE IF NOT EXISTS` 不重复创建，PROD 缺表时同一 SQL 仍会建表；这不等于 agent 根据 DEV 预检从两侧初始化中省略了该 SQL。迁库生成、异步执行与接口就绪见 `database-initialization.md`。

## 云数据库

云数据库是文档数据库，预检通过 `CloudDatabaseQuery` 按动作读取集合、索引、字段和文档，不使用 SQL 语义理解结果。

| 入参 | 使用规则 |
| --- | --- |
| `SQL` / `SQLParams` / `DatabaseName` | `SQL` 传空字符串；不传 `SQLParams` 与 `DatabaseName` |
| `CloudDatabaseQuery.Action` | `ListCollections`、`ListIndexes`、`SampleFields`、`QueryDocuments`、`CountDocuments` 之一。Schema 列出名称时传名称；只显示数字或没有枚举说明时传数字：`QueryDocuments`=1、`CountDocuments`=2、`ListCollections`=3、`ListIndexes`=4、`SampleFields`=5（数值以接口定义为准） |
| `CollectionName` | `ListCollections` 不传，其余动作必填 |
| `Filters` | 仅 `QueryDocuments` / `CountDocuments`，按 AND 组合；`Operator` 为 `EQ`=1、`NE`=2、`GT`=3、`GTE`=4、`LT`=5、`LTE`=6、`LIKE`=7、`IN`=8，传名称还是数字与 `Action` 相同。`Value` 是合法 JSON 时按对应类型匹配，否则按文本：字符串业务键要写成 `"10086"`，写成 `10086` 只匹配数字；`LIKE` 用 `%`、`_` 通配并用反斜杠转义；`IN` 用 JSON 数组或逗号分隔值 |
| `Sorts` / `Offset` | 仅 `QueryDocuments`；`Direction` 为 `ASC` / `DESC`，`Offset` 为跳过的文档数，分页时结合 `Truncated` 判断是否读完 |

动作用不到的字段传入非空值会返回参数错误；不要删掉条件后把结果当作原条件已生效。只有工具 Schema 没有 `CloudDatabaseQuery` 时，才记录“当前工具不支持云数据库预检”，改用 [数据库工具调用](database-tools.md#项目数据库操作) 的只读工具读取同一对象（`ListProjectDatabaseTables`、`GetProjectDatabaseTableSchema`、`QueryProjectDatabaseTableData`）。枚举只显示数字或缺少说明不是回退理由，按上表传值；按上表传值仍返回参数错误时，记录错误码与信息后再回退。回退工具无法确认的项（如未返回的索引）记为未知。

### 环境与资源状态

- DEV：只有 DEV 已开通云数据库的项目才接受 `CloudDatabaseQuery`，PROD 查询同样以 DEV 开通状态判定。返回“项目未启用云数据库（DEV 未开通）”的参数错误时，记为“资源未就绪（未知）”，开通完成后补查；即使错误信息建议改用 SQL，也不改用 SQL，不据此判断项目是 MySQL。
- PROD：先按 `cloud-database.md` 调用 `GetProjectDatabaseOverview`（`EnvType=PROD`）。`Status` 以数字返回时按 `Ready`=1、`Initializing`=2、`Failed`=3、`NotExists`=4 对应。`Status=NotExists` 表示首次生产部署前尚未创建，记为“PROD 尚未创建（首次发布后创建）”并按 PROD 缺失处理：完整声明代码依赖的集合、索引与必需 seed，不再调用本工具或其他 PROD 读接口，也不读 DEV 冒充 PROD。`Ready` 时继续用本工具查询 PROD；`Initializing`、`Failed` 记为“资源未就绪（未知）”，按下文的未知项处理。未经概览确认的 `405025`（数据库实例不存在）等错误记为未知。

### 动作与结果

| 动作 | 返回列 | 判断要点 |
| --- | --- | --- |
| `ListCollections` | `CollectionName`、`DocumentCount`、`DocumentStorage`、`IndexCount`、`IndexStorage` | 确认集合是否存在；文档数不能证明目标数据存在 |
| `ListIndexes` | `IndexName`、`IsUnique`、`Fields`（JSON 数组，元素为 `{"Field","FieldSort"}`）、`IndexStorage`、`HitCount` | 按字段集合、方向和唯一性与目标比较。复合索引在 `Fields` 中的先后顺序不可靠：服务端以无序结构返回，每次调用可能不同，不能据此判断顺序；顺序以 `AddProjectDatabaseTableIndex` 的实际参数和声明为准，缺少这类证据时记为未知。`Asc` / `Desc` 对应声明 `keys` 中的 `1` / `-1`；`_id_` 是系统主键索引，不写入索引声明 |
| `SampleFields` | `Field`、`Type`、`Nullable` | 只由前 100 条文档推断一级字段，不代表全部文档；空集合没有结果行，不能据此判断字段不存在 |
| `QueryDocuments` | 返回文档一级字段的并集，另返回 `Documents` | `Documents` 与 `Rows` 按位置对应，保留 `_id`、嵌套结构与值类型；字段缺失与 `null` 在 `Rows` 中都是 NULL，需要区分时读 `Documents` |
| `CountDocuments` | `Count` | 无法确认总数时返回 405026，缩小筛选范围后重试，不估算 |

`Type` 取值为 `String`、`Number`、`Bool`、`Object`、`Array`、`Null`，同一字段出现多种类型时以 `|` 连接；`Rows` 中字符串返回原文，其他值返回 JSON 文本。集合权限不在本工具范围内，用 `GetProjectDatabaseTableRule` 读取；`Rule` 为数字时按 `all_read_creator_write`=1、`only_creator_read_write`=2、`all_read`=3、`no_read_write`=4 解读。

### 按操作查询

| 准备进行的操作 | 先做的只读查询 | 结果如何影响代码 / 工具写入 / 声明 |
| --- | --- | --- |
| 创建 collection、补齐集合声明 | 两侧 `ListCollections`；集合已存在时再读 `ListIndexes`、`SampleFields` 与 `GetProjectDatabaseTableRule` | DEV 已存在则不重复创建；代码依赖的集合在 PROD 声明中保留并去重；已有集合的权限或索引与目标不符时说明差异，声明不会修改已有配置 |
| 新增索引、补齐索引声明 | 两侧 `ListIndexes` | 同名且字段集合、方向、唯一性一致，字段顺序也有建索引参数或声明证据一致，才算已满足；只凭 `ListIndexes` 不能确认复合索引顺序；DEV 缺失时再调用 `AddProjectDatabaseTableIndex`（`FieldSort` 按 `Asc`=1、`Desc`=2 传值）；同名但定义不同不能靠新增或改声明覆盖，说明差异，不擅自删除重建 |
| 编写依赖字段的查询、排序与写入代码 | `SampleFields`，必要时按业务键 `QueryDocuments` 读取 `Documents` | 按真实字段名与值类型设计类型定义和筛选；多类型字段做兼容或说明；样本中没有的字段不推断为不存在 |
| DEV 插入文档、seed / 导入声明 | 按业务键 `QueryDocuments`，范围较大时先 `CountDocuments` | DEV 已有且值符合时不重复插入；PROD 已有同一业务记录时按用户意图改用 `update` 或保留现状，不新增重复记录；PROD 确认不存在时才生成 `insert` |
| DEV 修改/删除文档、`update` / `delete` 声明 | 用拟使用的筛选条件 `CountDocuments` 确认范围，再 `QueryDocuments` 读取目标文档 | DEV 按已确认的范围写入；PROD 声明使用 `Documents` 中的真实 `_id` 和旧值生成字段变化，不扩大范围、不使用 DEV `_id` |
| 写入失败后的修复与重试 | 补查可能部分成功的集合、索引和文档 | 明确保留、补齐或重试哪些操作后再执行；不能见到重复或缺失错误就直接重建、删除或重复插入 |

### 双环境逐项判断

云数据库的 DEV 由 agent 调用工具初始化，PROD 由 `cloud-database/` 声明在生产部署时执行，两侧证据分别决定各自的处理；DEV 已有集合、索引或数据不能代替 PROD 证据。

| 初始化项 | DEV 证据决定 | PROD 证据决定 |
| --- | --- | --- |
| collection、索引 | 已存在且符合目标时才可省略对应 DEV 工具写入；缺失时创建并回读 | 代码依赖的集合与索引始终保留在声明中（平台跳过同名项）；预检用于发现同名不一致和首次部署 |
| 初始化数据 | 业务键记录已存在且值符合时才可省略 DEV 插入 | 业务键记录已存在且符合目标时不新增重复 `insert`，已有声明保留原 ID；值不同按用户意图 `update` 或保留现状；确认不存在时生成 `insert` |
| 任一项未知 | 不执行依赖该事实的 DEV 写入，补查后再处理 | 保留完整的集合、索引与必需 seed 声明；不生成依赖真实 `_id` 的 `update` / `delete` |

预检快照只用于设计代码与声明，**不能写成“集合已存在”的代码常量、在业务代码中按环境跳过集合或数据处理，或删除既有声明**。DEV 工具写入后仍按 `cloud-database.md` 回读核对；发布后用 PROD 只读查询回验，不能只凭部署成功认定声明已生效。

## 交付前回读

交付前回读预检证据，分别报告 DEV/PROD 已完成与未知项；缺少实际工具调用不得写“预检通过”。对每个计划省略的表、列、索引、集合、数据初始化项或 DEV 工具写入，列出所需环境均存在且符合目标的证据；未满足则保留该项初始化或声明。MySQL 对“DEV 已有表、PROD 尚无表”或“PROD 尚未创建”核对产物仍有基础建表、后续 ALTER / seed 的完整依赖链；云数据库核对代码依赖的集合、索引与必需 seed 均已声明。首次发布前不要求尚未创建的 PROD 查询成功，发布后再只读补验；只做 DEV 验收不能宣称 PROD 已迁库或已生效。
