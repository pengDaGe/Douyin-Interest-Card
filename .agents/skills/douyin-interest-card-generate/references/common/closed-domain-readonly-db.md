# 封闭域只读 DB 规则

用途：只在“封闭域服务需要读 DB”时读取。本文件承接 `fullstack.md` 中不适合让默认业务链路反复展开的重规则。

若当前需求没有封闭域读 DB，不要主动阅读或复述本文件。

先按 `DATABASE_TYPE` 选择存储：本文件的 SQL、helper 和代理协议仅适用于 `mysql`；`cloud_database` 改按 [云数据库规范](cloud-database.md) 的封闭域 SDK 与 ticket 规则读取，仍须保持只读。类型缺失或不是这两个精确值时，停止数据库实现并报告配置错误，不根据凭证或目录猜测。

## 何时必须读取

命中以下任一情况时必读：

- `closed-domain-server/` 中需要查库
- `ALL /api/dy_card/data` 落在封闭域，且数据不是纯 OpenAPI 桥接
- 需要区分 B 端预览 / 抖音云环境的读库路径
- 需要新增或修改以下 helper：
  - `closed-domain-server/src/lib/closed-domain-readonly-db.ts`
  - `closed-domain-server/src/lib/preview-read-only-mysql.ts`
  - `closed-domain-server/src/lib/read-only-mysql-proxy.ts`
  - `closed-domain-server/src/lib/read-only-sql.ts`

## 统一入口

- `DATABASE_TYPE=mysql` 时，封闭域业务代码只允许调用：

```ts
queryClosedDomainReadOnly(sql: string, options?: {
  database?: string;
  sqlParams?: readonly (string | number | bigint | boolean | Date | null)[];
})
```

- 该函数固定放在：

```text
CLOSED_DOMAIN_SERVER_ROOT/src/lib/closed-domain-readonly-db.ts
```

- 禁止在业务 `service/controller` 中：
  - 直接调用 `queryClosedDomainMySQL()`
  - 自行拼接代理 URL
  - 自行判断是否走代理
  - 直接 new MySQL 连接池绕过统一入口
- 若 SQL 需要动态条件，统一通过 `sqlParams` 传值，由模板 helper 先格式化为完整 SQL；不要把原始 `?` 占位符直接发给抖音云只读代理。

## 环境分流

### B 端预览 / 沙盒同容器

判定：

```ts
(process.env.APP_ENV ?? 'DEV').toUpperCase() === 'DEV'
```

约束：

- 使用 `MYSQL_ADDRESS` / `MYSQL_USERNAME` / `MYSQL_PASSWORD` 直连开发库
- 只允许只读 SQL
- 不能写库、迁库、seed、补偿写库

### 抖音云测试 / 线上封闭域

判定：`APP_ENV !== DEV`

约束：

- 禁止直连 MySQL
- 必须通过固定只读代理：

```text
POST http://closed-domain-sql-proxy.dyc.ivolces.com/vi/mysqlproxy
```

- 请求体只允许：

```json
{
  "sql": "SELECT ...",
  "database": "myapp"
}
```

- 不要传 `host`、`port`、`user`、`password`、`env_type`、`request_type`
- Body 不超过 `1 MiB`
- URL 不带 query 参数
- **抖音云只读代理不支持 MySQL prepared statement / bind params**。像 `WHERE id = ?` 这样的 SQL 若不先展开为完整字符串，会直接返回 MySQL 1064 语法错误。

推荐写法：

```ts
const result = await queryClosedDomainReadOnly<{ user_id: string }[]>(
  'SELECT user_id FROM profile_users WHERE open_id = ? AND gender = ? LIMIT 1',
  {
    sqlParams: [openId, gender],
  },
);
```

禁止把下面这种只在 B 端预览能工作的写法交给线上：

```ts
queryClosedDomainReadOnly(
  'SELECT user_id FROM profile_users WHERE open_id = ? AND gender = ? LIMIT 1',
);
```

## SQL 限制

只允许单条只读 SQL：

- `SELECT`
- `SHOW`
- `DESC`
- `DESCRIBE`
- `EXPLAIN`

禁止：

- `INSERT`
- `UPDATE`
- `DELETE`
- `REPLACE`
- `CREATE`
- `ALTER`
- `DROP`
- `TRUNCATE`
- `SELECT ... INTO OUTFILE`
- `FOR UPDATE`
- `FOR SHARE`
- `LOCK IN SHARE MODE`
- 多语句
- MySQL 可执行版本注释 `/*! ... */`

## database 字段限制

- `database` 只能匹配 `[a-zA-Z0-9_]`
- 最大长度 `64`
- 默认库名为 `myapp`

## 日志与错误

- 日志中不要打印完整 SQL 正文
- 不要打印数据库密码或代理注入字段
- 建议区分日志前缀：
  - `[ClosedDomain][PreviewDB]`
  - `[ClosedDomain][CloudProxyDB]`

## verify 对齐

若模板或项目已启用 `pnpm verify` / `check-runtime-errors`，需满足：

- `server/src/**` 不能直接误用封闭域高敏 OpenAPI
- `DATABASE_TYPE=mysql` 时，`closed-domain-server/src/**` 中不能绕过 `queryClosedDomainReadOnly()`
- 需要保留只读 DB helper 文件结构，避免触发静态守卫

## 默认结论

如果当前业务只需要封闭域高敏 OpenAPI 桥接，而不需要封闭域查库，那么到此为止；不要再额外生成封闭域 DB 代码。
