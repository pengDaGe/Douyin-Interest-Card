# MySQL 异步初始化

仅适用于 `DATABASE_TYPE=mysql` 且已有明确存库需求的工程；云数据库按 `cloud-database.md` 执行，不使用本文件的 SQL、worker 与依赖守卫。本轮新增或修改数据库接口，或 agent 准备编写、修改或执行 DDL / DML（含手动 init、会迁库的 verify、失败修复和重试）时，先按 [数据库只读预检](database-preflight.md) 完成 DEV/PROD 预检与结果决策；本文件负责迁库的生成、异步执行、接口就绪与验收。无库任务跳过。

迁库和写入只配置在开放域 `server/sql/`。封闭域服务沿用 `closed-domain-readonly-db.md` 的只读代理，不新增 SQL worker，也不使用开放域 worker 的本地文件守卫。兴趣卡 `/api/dy_card/data` 继续遵守 CardData 的轻量读取约束，不能在请求中等待或触发初始化。

混合工程的封闭域请求可能早于开放域初始化完成。开放域本地文件守卫不覆盖封闭域接口，也不能跨云端服务读取 `completedFiles` 来判定数据就绪。确实依赖初始化数据的封闭域接口需结合业务就绪标识，按自身契约返回可重试状态；保留真实查询错误，不吞成成功空数据，不在封闭域触发补库或等待迁库。模板不自动提供跨服务的数据就绪保证。

## 按真实依赖安排初始化

服务监听端口、健康接口、无库页面不依赖 SQL 完成。全部迁库在独立 worker 执行；禁止在 `run.sh`、`main.ts`、模块 import、provider 构造函数、启动生命周期 hook 中等待 SQL 或资源开通。

| 初始化项 | 生成与执行方式 |
| --- | --- |
| 建库、建表、字段/索引升级 | 异步执行，但在后台任务内部保持依赖顺序；先完成结构文件，再处理数据文件 |
| 接口必需的 seed | 异步执行；该接口声明结构与必需 seed 文件，未完成时返回 503 |
| 无关表、可选 seed、历史回填、大批量导入 | 放在后续独立文件异步执行，不列为无关接口的依赖 |
| 已有结构、索引或数据 | 按 `database-preflight.md` 的双环境逐项规则判断能否省略重复初始化；保留各环境可重放的幂等迁移文件 |

不能仅凭“DDL / DML”分类为无依赖。记录每个数据库接口依赖哪些 SQL 文件，把必需结构安排在可选导入之前；建库文件名只用于建库，避免普通 seed 名含 `database` 被提前执行。

在相关 repository 操作入口调用现有封装：

```ts
import { requireDatabaseInitialization } from '../lib/database-initialization';

requireDatabaseInitialization(['001_create_database.sql', '010_catalog_schema.sql']);
// 仅本接口必须有预置目录时，再加入对应的 100_catalog_seed.sql。
// 然后调用 getConnection()，执行真实查询。
```

可选测试数据、演示数据只列为实际消费它们的演示接口依赖。普通用户的列表、新增、编辑、删除只声明所需结构文件；不要把测试 seed 加入所有操作共用的 `connection()` / `getConnection()` 守卫。只有每个调用方都必须依赖该 seed 时，才可放入共用守卫。seed 数量或执行耗时不决定依赖归属。

守卫按文件完成状态立即判断，不等待、不轮询。缺少依赖返回 `DATABASE_INITIALIZING` / HTTP 503；依赖初始化失败返回 `DATABASE_INITIALIZATION_FAILED` / HTTP 503。保留异常交给框架，不吞成空列表或 success=true。前端给出“数据准备中/失败”和可重试反馈；不影响无依赖页面与接口。完整初始化 ready 也不能放行未执行的依赖文件。

**就绪状态必须绑定实际连接目标。** 使用 `scripts/mysql-target.js` 统一解析连接配置；接口守卫和 `getConnection()` 共用同一份服务配置快照，资源未就绪时允许后续加载，配置完整后固定到服务生命周期。不要让守卫随环境变量改变而检查另一连接池的状态。自定义库名统一通过 `MYSQL_DATABASE` 配置（默认 `myapp`），同步核对历史 SQL 的 `USE` 和限定库名；已有自定义连接逻辑必须接入相同配置来源。状态文件和本地锁按项目及目标环境、主机、端口、账号、库名隔离；`MYSQL_INIT_STATUS_FILE` 只指定基础路径，实际文件仍追加目标摘要。旧的无目标状态或目标不匹配的状态不能作为就绪证明。

**错误要穿透所有响应包装层。** 从 repository 到 service、controller、全局 filter/interceptor 均不得把上述 503 改为 HTTP 200、`success: true`、空数据或默认/demo CardData；即使标注 `source: fallback` 也不能冒充成功。数据库初始化 503 优先于卡片成功响应的 HTTP 200 约定。异步读库必须 `await` 后再组装结果；现有 CardData 模板会原样抛出 Nest 503，扩展业务时保留该分支，不能为通过 verify 探测去掉它。封闭域不导入开放域守卫，只透传自身契约产生的可重试错误。

## 大 SQL 与启动入口

- 使用模板 `server/scripts/start-server.js` 管理服务和独立初始化 worker。生产 `run.sh`、`start:prod` 与开发 `start:dev` 均经此入口；SQL 出错只记录初始化失败，服务保持运行。服务退出或收到终止信号时回收 worker。
- 开发 CLI 的启动预检在受管 dev 环境中立即返回，worker 等待后续资源注入；不要恢复为同步迁库。显式 `pnpm init-mysql-db` 默认同步；需要从受管 dev 子进程强制迁库时用 `node server/scripts/init-mysql-db.js --wait`。`pnpm verify` 的迁库检查仍等待结果，不能因服务端口已开就认定数据库验收通过。 dev、verify 与 CLI 显式 init 使用相同的开发环境解析：默认 `APP_ENV=DEV`，项目 `.env.dev` 的显式配置优先；不要让 verify 单独继承沙盒镜像的环境值。
- worker 流式读取 SQL 文件、逐条执行，避免整文件读入并多次 split。单条语句上限 1 MiB；超限明确失败，不能静默截断或跳过。超大 seed 拆成多个幂等语句，建议每批不超过 500 行；文件内部保持顺序，不并发依赖 DDL/DML。
- 幂等重放还需考虑多副本同时启动。模板本地锁只避免同一容器的 worker 与手动验证并发；不能用它宣称跨副本互斥。禁止通过初始化做破坏性迁移。
- 查看 `[mysql-init]` 日志与 `scripts/mysql-init-state.js` 的 `readStatus()`：`pending → running → ready/failed`，包含 `currentFile`、`completedFiles`。状态不保存凭据和 SQL 正文；初始化失败不等于业务已就绪。

## 已有工程与验收

已有工程保留用户业务，按 `legacy-project-compatibility.md` 合并启动器、worker、状态/连接目标/流式读取/环境脚本、连接池及依赖守卫，接入 server 的启动命令和同步迁库入口。禁止 re-init 覆盖。自定义启动 hook 或迁库脚本先核对并局部接入，不能只复制文档后宣称升级完成。

验收慢 SQL/未就绪资源期间服务和无库接口可用；相关接口返回 503；结构完成而无关 seed 未完成时，只依赖结构的接口可用；SQL 失败可定位且服务仍存活；服务终止后无残留 worker；同步迁库/verify 保留失败退出码。保持 dev 服务在线，从独立进程执行 verify：未显式设置 `APP_ENV` 的同库重放不应使已就绪接口退回 503；另一目标库的初始化、失败或完成均不得覆盖当前服务状态，也不能放行当前库尚未完成的依赖。保留 `scripts/`、`sql/` 和依赖守卫的构建产物进入 `server.zip`。

交付前按 `database-preflight.md` 回读预检证据，报告 DEV/PROD 已完成与未知项，并核对省略项的双环境证据和完整迁移依赖链；只做 DEV 验收不能宣称 PROD 已迁库。分别验证初始化未完成和失败穿过最终接口后仍为 503，不能只测 repository 守卫或只看端口已开。
