# 兴趣卡与落地页排行榜规范

本文件定义抖音兴趣卡（`opencard/`）与兴趣卡落地页（`src/` + `server/`）的通用排行榜产品规则、数据库建模、`CardDataModel` 单读接口契约、抖音头像昵称授权记忆流及验收标准。在 `opencard.md` 优先级体系中属于 **P4 业务专项 reference**，严格服从 P0～P3 的目录、单读接口、Taro DSL、`Lynx` 无纵向滚动与服务域隔离硬约束。

---

## 1. 服务域边界、存储分流与合规红线（写代码前必判）

先按 [服务端必要性前置判断](server-requirements.md#兴趣卡硬约束与阻断) 核对平台允许模式和双端真实能力。下文开放域 `server/`、数据库开通和服务端 SDK 流程仅适用于已获准使用业务服务端的工程。平台为 `none` 时，只有 `cloud-database.md` 的前端直连条件全部成立、且完整保留真实成绩、可信计分、身份与排名语义，才可按已核实的公开客户端能力实现；无法满足时说明当前不支持并阻断，不因排行榜需要后端而回退开放域服务。

1. **仅开放域可做排行榜（封闭域不支持排行榜）**：
   - 排行榜需要将各用户的实时成绩持久化写入业务数据库（`hasOpenDatabaseWriteDependency = true`），而封闭域（`closed`）禁止写业务数据库，因此**只有开放域（`open`）能做排行榜，封闭域（`closed`）不支持排行榜**。
   - **严禁降级伪造**：任何情况下（尤其是封闭域工程中）禁止用前端本地 `Storage`、进程内存或写死假玩家列表伪造“单机假排行榜”（用户明确声明只要纯静态视觉示意图除外）。
   - **服务域互斥处理（对齐 `private-data-intent-routing.md`）**：
     - **纯开放域新/旧工程**：确认用户明确提出排行榜需求且平台允许业务服务端后，按下方存储分流开通并初始化数据库，所有排行榜与 `CardData` 接口统一落在开放域 `server/`；`none` 按本节前置判断处理，不进入该后端流程。
     - **存量封闭域工程新增排行榜**：命中写库冲突（`requestRequiresOpenDependency = true` → `action=ask_leave_closed_domain`），必须先调用 `ask_user_question` 询问是否取消当前使用的账号数据能力以添加排行榜；用户未明确确认取消前保持工程不变。
     - **存量开放域含排行榜工程新增封闭域能力**：`hasOpenDatabaseWriteDependency = true` → `action=ask_cancel_open_dependencies`，先调用 `ask_user_question` 询问是否取消排行榜功能以接入目标账号数据能力。
     - **新建工程同轮同时要求封闭域高敏能力 + 排行榜**：不属于可共存的「混合新项目」（排行榜需对局/挑战实时写库，非静态目录只读），必须先调用 `ask_user_question` 用简短业务语言说明两者无法同时支持，请用户在取消排行榜或取消对应账号数据能力间二选一，确认前不初始化、不开库、不写业务代码。
2. **存储引擎严格服从 `DATABASE_TYPE`**：
   - 确认用户明确提出排行榜需求（注意：用户仅点选助手自拟候选玩法文案不算明确存库授权，见编排提示词存库判定）且通过本节前置判断后，按 `${SKILL_DIR}/references/common/database-tools.md` 读取环境变量 `DATABASE_TYPE` 并开通对应存储。以下为平台允许的服务端实现流程，严禁猜测类型或同时生成两套存储：
     - `DATABASE_TYPE=mysql`：按 `${SKILL_DIR}/references/common/database-initialization.md` 与 `database_specification.md` 执行只读预检、编写 `server/sql/` 幂等建表脚本并实现关系型仓储。
     - `DATABASE_TYPE=cloud_database`：按 `${SKILL_DIR}/references/common/cloud-database.md` 使用项目数据库工具创建 `DEV` 集合与复合索引、生成 `cloud-database/` 线上声明，并通过 `@open-dy/node-server-sdk@1.3.0-beta.1` 的 `dySDK.database` 读写；**禁止生成 `SQL`、`server/sql/` 或调用 `init-mysql-db`**。
3. **准入与内容合规红线**：
   - 排行指标仅限游戏得分、通关层数、答题正确数、竞速耗时等纯娱乐计分，**严禁涉及充值、押注、积分交易或兑换财物**。
   - **严禁开放用户自由输入昵称、手填头像 `URL` 或从相册自传头像上榜**（规避公域分发 `UGC` 审核风险）：上榜用户名片只能来自「抖音官方授权（`getUserProfile`）」或「系统绑定的默认编号 + 按卡片视觉生成的默认头像池」。
   - **基础信息搜索词红线**：按 `microapp.md`「别名 & 标签生成要求」，即便卡片包含排行榜功能，写入 `searchAlias` / `searchTag` 时也**绝对禁止出现「排行榜」「排名第一」「最高分」等违禁词**。

---

## 2. 榜单核心业务规则

### 2.1 入口与双端空间承载

- **设计阶段（`DESIGN.md`）前置规划**：涉及排行榜时，`DESIGN.md` 必须同时明确双端承载形态，并在素材清单中结合当前卡片视觉方向（如复古像素、国风插画、`3D` 潮玩、极简扁平等）专门规划 **3～4 张 `1:1`（建议 `256×256`）主题默认头像物料**。
- **兴趣卡（`opencard/`）**：提供 1 处排行榜入口（如卡面顶栏徽章或局末结算区的「排行榜」按钮）。因固定 widget **严禁纵向滚动**（`opencard.md`），卡内完整榜单必须采用**固定条数离散翻页**（按 `300/436` 槽高预算每页展示 3～4 条，配 `上一页 / 第 X/Y 页 / 下一页` 点击按钮），底部固定展示不透底实心底色的「我的名次」栏。
- **兴趣卡落地页（`src/`）**：
  - 主界面保留 1 处固定「排行榜」入口；
  - 若为闯关/对局/答题类玩法，**局末结算面板内嵌露出「总榜前 3 名摘要 + 我的名次 + 查看完整榜单按钮」**；
  - 点击主界面「排行榜」或结算面板「查看完整榜单」，打开完整榜单浮层/视图。

### 2.2 展示数量硬契约（严禁截断为 3 条或填充假行）

- **完整榜单最多展示前 100 名**（服务端完整榜查询默认上限 `100` 条）：
  - 当前真实上榜人数 `< 100` 时，**有多少真实上榜用户就展示多少条**；
  - **禁止**把完整榜单查询写死为 `3` 条上限导致完整榜单最多只显示 3 条；
  - **禁止**在真实人数不足时拼接「虚位以待」「神秘玩家」等占位假数据行。
- **个人名次展示口径**：
  - 服务端按前 `501` 名范围计算当前用户排名：第 `1～500` 名精确展示 `第 N 名`，第 `501` 名及以后展示 `500+`。
- **人数统计与名次计算限制**：
  - 默认不查询或展示总上榜人数、参与总人数、百分位，不为这些功能额外维护人数计数器。
  - 个人名次沿用既有读取范围与显示规则，不为计算全局精确名次扩大范围、统计全部领先用户或遍历全榜。
  - 禁止排行榜读取链路为上述功能执行全期 `COUNT`、`CountDocuments` 或聚合计数。
- **三类状态严格区分**：
  1. **加载中**：首次拉取或切换榜期未返回前展示明确加载态，禁止先闪现「未上榜」。
  2. **从未参与过**（用户档案 `hasPlayed = false / 0`）：我的名次区展示引导文案（如「完成一局后查看名次」）。
  3. **参与过但当前榜期无成绩**（`hasPlayed = true / 1` 且当前日/周/月无记录）：展示「本期暂无成绩」。

### 2.3 榜期与北京时间（`UTC+8`）自动换榜

- 默认提供四期切换，**默认选中「总榜」**：
  - `total`（总榜）：固定键 `total:all`，长期保留历史最佳成绩。
  - `daily`（日榜）：`daily:YYYY-MM-DD`，按**北京时间每日 `00:00`** 开新榜。
  - `weekly`（周榜）：`weekly:YYYY-MM-DD`（取所属自然周周一日期），按**北京时间每周一 `00:00`** 开新榜。
  - `monthly`（月榜）：`monthly:YYYY-MM`，按**北京时间每月 1 日 `00:00`** 开新榜。
- **时区硬约束**：服务端计算榜期键必须显式按 `timestampMs + 8 * 3600 * 1000` 后使用 `getUTCFullYear / getUTCMonth / getUTCDate / getUTCDay` 派生，禁止依赖服务器本地时区 `getHours()`。
- **一人一期一名次 & 同分先达者靠前**：
  - 一次有效成绩提交同时写入当期 `daily`、`weekly`、`monthly` 与 `total` 四条周期记录；
  - 同一用户在同一榜期只保留 **1 条最佳成绩**；
  - 当新成绩与历史最佳成绩相同时，**保留最早达成毫秒时间戳 `achieved_at_ms` 不变**，排序按 `(best_score DESC, achieved_at_ms ASC)`（耗时类升序指标改为 `best_score ASC`），确保同分先达到者排在前面。

---

## 3. 用户身份绑定与抖音授权流程（重点）

### 3.1 身份标识与按卡片视觉生成的默认名片

1. **用户唯一 `ID` 解析优先级**：
   - 优先取服务端请求头 `x-tt-openid`（真实抖音宿主环境自动注入，不可伪造）；
   - 开发预览环境无 `x-tt-openid` 时，回退使用前端首次生成并持久化到本地 `Storage` 的 `playerId`。
2. **默认昵称与卡片同风默认头像池**：
   - 未授权抖音资料时，服务端基于 `userId` 哈希确定性派生（并在首次写库时持久化绑定）：
     - 默认昵称：`用户_<6位短码>`（如 `用户_257101`）；
     - 默认头像：从本卡按视觉主题生成的 **3～4 张 `1:1` 默认头像物料池** 中按哈希稳定选取 1 张。
   - 默认头像生图后若返回带 `x-expires`、`x-signature`、`Expires`、`lk3s` 等时效参数的地址，必须先走 `transfer_file` 转存为内部稳定无时效 `https://` 地址后再写入代码常量（遵循 `fullstack.md`「静态资源交付」规范，禁止引用 `aio_server` / `aio_fe` / `open_ai_coding_chat_server` 等开发沙盒地址或下载进 `src/`）。

### 3.2 兴趣卡落地页授权流程（自动弹窗最多 2 次 + 排行榜手动补授权）

> **平台限制前置认知**：
> 1. 兴趣卡（`opencard/`）不支持拉起用户授权（见 `opencard.md`），授权入口**只设在兴趣卡落地页（`src/`）**；授权落库后双端共享同一份云端名片。
> 2. 抖音 `tt.getUserProfile` / `Taro.getUserProfile` **必须在用户真实点击手势（`tap gesture`）回调中同步直接调用**，严禁放在 `useReady` / `useEffect` 中自动调用，也严禁在调用前 `await` 异步请求（否则触发 `111601: getUserProfile:fail must be invoked by user tap gesture`）。

因此，**「一个兴趣卡落地页最多只自动弹 2 次授权引导弹窗，满 2 次未授权后仅保留排行榜内手动授权按钮」**必须按以下状态机实现：

1. **本地授权状态与自动弹窗计数持久化**：
   - 在落地页使用同步 `Storage`（`Taro.getStorageSync` / `Taro.setStorageSync`）维护本地状态对象（如 `<app_prefix>_douyin_auth_v1`），包含：
     - `status`: `'unknown' | 'granted' | 'rejected'`
     - `autoPromptCount`: `number`（当前落地页已自动弹出授权引导窗的累计次数，初始为 `0`，自动弹出上限为 `2`）
   - 若服务端返回的个人名片已为 `avatarSource === 'douyin'`，前端自动将本地 `status` 同步为 `'granted'`。
2. **前 2 次进入落地页自动弹引导窗（上限 `autoPromptCount < 2`）**：
   - 每次进入落地页初始化时读取本地记录：仅当 `status !== 'granted'` 且 `autoPromptCount < 2` 时，首屏立即展示页内授权引导弹窗（说明授权抖音头像与昵称用于排行榜展示，并提供「暂不授权」与「立即授权」两个按钮），并将 `autoPromptCount` 加 `1` 写回本地 `Storage`（必须配合页面实例级 `useRef` 标记保证单次进入仅累加 `1` 次，避免开发环境 `StrictMode` 双执行把单次进入误计为 `2` 次）。
   - 点击「暂不授权」：保留当前已累加的 `autoPromptCount`，将 `status: 'rejected'` 写入本地 `Storage` 并关闭弹窗，直接以默认身份进入可玩态。
   - 点击「立即授权」：在按钮 `onClick` 中**同步调用** `getUserProfile`：
     - 用户同意：拿到 `nickName` 与 `avatarUrl`（若 `avatarUrl` 带时效或临时签名，服务端按需转存或在读取时做过期回退兜底）后提交服务端名片同步接口，写入 `{ status: 'granted', autoPromptCount }` 并关闭弹窗；
     - 用户在系统授权框点拒绝/取消（如 `errNo === 111690` 或 `errMsg` 含 `deny / cancel`）：写入 `{ status: 'rejected', autoPromptCount }` 并关闭弹窗，不弹报错阻塞游玩。
3. **满 2 次未授权或已授权后进入落地页静默不打扰**：
   - 只要本地 `Storage` 中 `status === 'granted'`，或 `autoPromptCount >= 2`，第 3 次及后续进入、刷新落地页**一律不再自动弹出授权引导窗**。
4. **排行榜内手动授权入口（不受 2 次自动弹窗上限限制）**：
   - 在落地页「排行榜」弹窗顶部的个人名片栏：未授权时始终展示醒目的「授权头像昵称」按钮，用户主动点击时同步调用 `getUserProfile`（即使 `autoPromptCount` 已满 `2` 次仍可手动触发；授权成功后更新本地 `status: 'granted'`、按钮切换为「已授权」标识并刷新榜单）。
5. **前后端双重禁止自定义修改**：
   - 前端**严禁提供**任何修改昵称输入框、头像 `URL` 输入框、相册选图或随机换头像按钮。
   - 服务端名片接口只接受 `source === 'douyin_auth'`，对昵称做长度裁剪、不可见控制字符过滤与文本内容安全检测，对头像校验合法 `https://` 协议（拒绝开发沙盒地址与非法内网地址）；成绩上报接口忽略客户端传入的任何昵称/头像字段，只从用户档案表/集合读取已绑定名片。
   - **隐私协议与模拟器重载**：使用 `getUserProfile` 时，确保隐私协议已配置「用户昵称、头像」（`microapp.md`），首次新增隐私项后按 `SKILL.md` 第 8 步主动刷新/重启右侧落地页模拟器核验生效。

---

## 4. 数据库存储建模（按 `DATABASE_TYPE` 二选一）

### 4.1 `DATABASE_TYPE=mysql`（关系型 MySQL）

遵循 `database-initialization.md` 与 `database_specification.md`（`InnoDB`、`utf8mb4`、`id bigint unsigned AUTO_INCREMENT` 主键、全字段 `NOT NULL` + `DEFAULT` + `COMMENT`、必备 `create_time` / `update_time`、幂等脚本置于 `server/sql/`）：

```sql
CREATE TABLE IF NOT EXISTS `app_user_profile` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT COMMENT '自增主键',
  `user_id` varchar(64) NOT NULL DEFAULT '' COMMENT '用户唯一标识(openid或本地持久化id)',
  `default_nickname` varchar(64) NOT NULL DEFAULT '' COMMENT '系统绑定默认昵称(用户_uuid)',
  `default_avatar` varchar(512) NOT NULL DEFAULT '' COMMENT '系统绑定默认头像稳定URL',
  `auth_nickname` varchar(64) NOT NULL DEFAULT '' COMMENT '抖音授权昵称(未授权为空)',
  `auth_avatar` varchar(512) NOT NULL DEFAULT '' COMMENT '抖音授权头像URL(未授权为空)',
  `avatar_source` varchar(16) NOT NULL DEFAULT 'default' COMMENT '名片来源:default/douyin',
  `has_played` tinyint unsigned NOT NULL DEFAULT 0 COMMENT '是否完成过至少一次有效成绩:0否1是',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_app_user_profile_uid` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='排行榜绑定用户名片表';

CREATE TABLE IF NOT EXISTS `app_period_rank` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT COMMENT '自增主键',
  `period_key` varchar(32) NOT NULL DEFAULT '' COMMENT '榜期键:total:all/daily:YYYY-MM-DD/weekly:YYYY-MM-DD/monthly:YYYY-MM',
  `period_type` varchar(16) NOT NULL DEFAULT 'total' COMMENT '榜期类型:total/daily/weekly/monthly',
  `user_id` varchar(64) NOT NULL DEFAULT '' COMMENT '用户唯一标识',
  `display_nickname` varchar(64) NOT NULL DEFAULT '' COMMENT '冗余展示昵称',
  `display_avatar` varchar(512) NOT NULL DEFAULT '' COMMENT '冗余展示头像URL',
  `best_score` bigint NOT NULL DEFAULT 0 COMMENT '本期最佳成绩',
  `achieved_at_ms` bigint unsigned NOT NULL DEFAULT 0 COMMENT '首次达成该最佳成绩的毫秒时间戳',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_period_user` (`period_key`, `user_id`),
  KEY `idx_period_rank_sort` (`period_key`, `best_score` DESC, `achieved_at_ms` ASC, `id` ASC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='排行榜分期最佳成绩表';
```

- **幂等破纪录更新（高分优先示例）**：
  ```sql
  INSERT INTO `app_period_rank`
    (`period_key`, `period_type`, `user_id`, `display_nickname`, `display_avatar`, `best_score`, `achieved_at_ms`)
  VALUES (?, ?, ?, ?, ?, ?, ?)
  ON DUPLICATE KEY UPDATE
    `achieved_at_ms` = IF(VALUES(`best_score`) > `best_score`, VALUES(`achieved_at_ms`), `achieved_at_ms`),
    `best_score` = IF(VALUES(`best_score`) > `best_score`, VALUES(`best_score`), `best_score`),
    `display_nickname` = VALUES(`display_nickname`),
    `display_avatar` = VALUES(`display_avatar`);
  ```
- **授权名片变更同步**：更新 `app_user_profile` 后同步刷新该用户在 `app_period_rank` 中的 `display_nickname` 与 `display_avatar`。
- **`LIMIT` 兼容要点**：按 `business-experience.md`，部分 `mysql2` 代理不支持 `LIMIT ?` 占位符，完成整数边界校验后使用固定整数字面量 `LIMIT 501`。

### 4.2 `DATABASE_TYPE=cloud_database`（抖音云文档数据库）

严格遵循 `cloud-database.md`（不生成任何 `SQL` 或 `server/sql/`）：

1. **集合与索引规划**（`DEV` 用 `CreateProjectDatabaseTable`、`UpdateProjectDatabaseTableRule`、`AddProjectDatabaseTableIndex` 创建并回读，同时同步写入项目根目录 `cloud-database/manifest.json`、`collections/*.json`、`indexes/*.json`）：
   - `app_user_profile`：唯一索引 `uk_user_id`（`{ "userId": 1 }`，`unique: true`），保存 `userId`、`defaultNickname`、`defaultAvatar`、`authNickname`、`authAvatar`、`avatarSource`、`hasPlayed`。
   - `app_period_rank`：唯一索引 `uk_period_user`（`{ "periodKey": 1, "userId": 1 }`，`unique: true`）与排序复合索引 `idx_period_score_time`（高分优先为 `{ "periodKey": 1, "bestScore": -1, "achievedAtMs": 1 }`，`unique: false`）。
2. **服务端幂等破纪录写入**：在 `server/` 中按 `cloud-database.md` 的运行形态规则调用 `@open-dy/node-server-sdk@1.3.0-beta.1` 的 `dySDK.database`：查询当期 `(periodKey, userId)` 文档，不存在则插入，已存在且仅当新成绩严格优于原 `bestScore` 时更新 `bestScore` 与 `achievedAtMs`（平分保留原 `achievedAtMs`），授权资料变更时批量更新该用户的 `displayNickname` 与 `displayAvatar`。查询榜单时按复合索引排序并分页读取（如每批有界 `limit` 直至取满前 `100` 展示项或前 `501` 名次判定范围）。

---

## 5. 双端数据契约与前端渲染避坑

### 5.1 兴趣卡（`opencard/`）基础四榜快照与实时查询

- 按 `card-data-model.md`「分发接口与实时取数」处理：服务端在 `/api/dy_card/data` 的 `CardData.views` 中下发可缓存的基础四榜快照 `boardsByPeriod: Record<'total' | 'daily' | 'weekly' | 'monthly', PeriodBoardSummary>`（每期包含最多前 100 名精简字段 `rank / userId / nickname / avatar / score` 与当前用户 `myRankInfo`）。Feed 分发链路调用该接口的超时为 2 秒，只做有界轻量读取和组装，不能为四榜执行重查询或同步全期聚合。
- 兴趣卡前端首屏通过 `resolveCardData()` 消费，切换总/日/周/月榜默认直接读取本地 `boardsByPeriod[period]` 并重置页码为第 1 页。需要最新成绩或名次时，尤其局末成绩提交 `POST /api/[module]/records` 成功后，按需调用同一服务域的独立实时查询接口，只更新需要及时刷新的榜单字段；查询沿用本文件的读取范围与 `500+` 展示限制，不阻塞基础渲染。
- 不为普通视图切换新增重复渲染接口；需要更新基础 CardData 时仍可使用 `fetchCardData()`，但端上会缓存 `/api/dy_card/data` 返回结果，重新请求不保证数据实时。提交成绩仍走独立 `mutation`，不返回 UI 渲染字段；实时查询保留原有鉴权与读写分离规则。
- 将卡片侧调用的提交成绩 `mutation` 及独立实时查询路由同步登记到 `config/card-routing.json` 的 `cardData.routes`。

### 5.2 渲染与视觉避坑清单

1. **禁止透底叠字**：排行榜浮层的底部「我的名次」吸底栏必须使用**不透明实心底色**（如深色主题用实心深灰蓝、浅色主题用实心纯白），避免与背后画布 `HUD` 或列表项文字重叠。
2. **落地页列表容器与头像组件兼容**：
   - 落地页页面主列表遵守 `microapp.md` 不用顶层 `ScrollView`；排行榜弹窗内部定高列表使用 `flex-1 min-h-0 overflow-y-auto` 容器承接最多 100 条纵向浏览。
   - Taro `<Image>` 渲染榜单小头像时，显式声明 `mode="aspectFill"`、块级显示与具体宽高，并绑定 `onError` 自动回退至预置稳定默认头像（服务端输出前同步检查含过期 `x-expires` 参数的历史授权头像并自动回退 `defaultAvatar`），杜绝出现空白灰块。
3. **兴趣卡 `Canvas` 同屏适配**（若排行榜叠加在 `Canvas` 小游戏卡面上）：打开排行榜浮层时暂停底层高频游戏逻辑或拦截点击穿透（`onClickCatch` + `stopPropagation`），且在预览环境下仅当 `canvasNode.style` 存在时设置 `canvasNode.style.width = '100%'; canvasNode.style.height = '100%'; canvasNode.style.display = 'block'`，避免内层画布按原始像素宽高溢出裁切。

---

## 6. 交互与视觉验收清单（`E2E` 必测）

1. **多人数展示核验**：存储中存在 `> 3` 名玩家成绩时，点开兴趣卡排行榜（验证分页如 `第 1/2 页` 可翻页看到第 4 名及之后玩家）与落地页完整榜单（验证一次性展示全部真实上榜玩家，未被截断为 3 条，也无「虚位以待」假行）。
2. **四榜切换核验**：依次点击「总榜 → 日榜 → 周榜 → 月榜」，确认列表数据、标题与我的名次随所选周期真实联动刷新（`business-experience.md`）。
3. **自动弹窗最多 2 次闭环核验**：
   - 无本地记录第 1 次打开落地页 → 立即自动弹出第 1 次授权引导窗（`autoPromptCount = 1`），点击「暂不授权」关闭；
   - 刷新或重新进入落地页（第 2 次） → 自动弹出第 2 次授权引导窗（`autoPromptCount = 2`），点击「暂不授权」关闭；
   - 再次刷新或重新进入落地页（第 3 次） → **确认不再自动弹出授权引导窗**；
   - 点击「排行榜」 → 确认顶部名片栏仍可点击「授权头像昵称」按钮主动发起授权，且页面内**无任何手动输入昵称或上传/切换头像控件**。
4. **截图目检**：分别对「兴趣卡排行榜展开态」「落地页首次进入授权弹窗态」「拒绝后重进无弹窗态」「落地页排行榜展开态」实际打开截图目检，确认所有玩家头像完整显示、无空白灰块、底部「我的名次」无透底叠字，且浏览器控制台无报错。
