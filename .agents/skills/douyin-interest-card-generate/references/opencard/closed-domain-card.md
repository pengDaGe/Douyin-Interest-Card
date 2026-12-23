# 封闭域兴趣卡规范

封闭域 OpenCard 禁止调用 `Network.uploadFile`，包括默认上传地址、相对路径及完整 HTTP(S) URL；SDK 会调用 `fail` / `complete` 并返回 rejected Promise，不发起上传。开放域仍支持上传。

本 reference 适用于需求命中封闭域高敏 OpenAPI，并由 `private-data-intent-routing.md` 确认目标服务域的情况；用户措辞不能独立决定服务域。它只规定服务域、数据边界与工程动作；兴趣卡 UI、数据模型和视觉规则仍分别遵循 `opencard.md`、`card-data-model.md` 和目标工程 `DESIGN.md`。

## 读取顺序

1. `${CAPABILITY_SKILL_DIR}/references/common/openapi/guide.md`
2. `${SKILL_DIR}/references/common/private-data-intent-routing.md`
3. 本文件
4. `${SKILL_DIR}/references/common/privacy-service-consent.md`（准备实际调用高敏方法时）
5. `${SKILL_DIR}/references/opencard/opencard.md`

**已有工程优先**：目标工程已存在时，先读取 `${SKILL_DIR}/references/common/legacy-project-compatibility.md`。下方初始化和安装命令仅用于新工程或已确认满足脚本最新模板前提的工程；旧工程缺少 `opencard/`、`card-routing.json` 时不得据此初始化/补装或推断服务域。旧工程的当前服务域无法由源码、路由和服务端实现确认时，停止并报告，不执行 `--force --reuse`。

## 真实工程状态

每次开始前只从目标工程读取状态：

- `config/card-routing.json` 中 `cardData.serviceDomain="closed"` 表示封闭域，`"open"` 表示开放域。只有新工程不存在配置时才属于 `unselected`；已有工程缺少该文件时按 `legacy-unknown` 处理，遵循 `legacy-project-compatibility.md`，不能推断服务域或触发初始化。
- `config/card-routing.json` 中 `cardData.serviceDomain` 始终只允许 `open` 或 `closed`，无服务端也必须保留；`none` 仅表示部署方式，`closed-domain` 仅是用户描述，均不能写入服务域。
- 封闭域标识由 SDK 从 `cardData.serviceDomain` 构建派生：`closed` 为 `true`，`open` 为 `false`；不得单独配置。同步校验 `cardData.routes`、Empty 标记和实际业务目录。

整张兴趣卡的 CardData 只能落一个服务域：开放域在 `server/`，封闭域在 `closed-domain-server/`。封闭域不得调用外网、不得写项目业务库；开放域不得调用、代理、缓存或持久化封闭域高敏结果。

待切换确认时，回复正文同样只描述业务影响、简短问题和继续/停止选项，不先展示内部模式、action、API key、配置路径或迁移方案。确认后保留既有 UI，按 `legacy-project-compatibility.md` 完成独立服务、模块/路由注册、请求目标及启动/构建/pack 接入，再执行产物检查和 `pnpm verify`；没有运行记录不得宣称通过。

开放域 OpenAPI 可以在封闭域服务内通过平台 SDK 调用，不因能力标签切换 CardData 服务域或取消账号数据能力；实际外网 / 写库冲突和高敏数据转运仍按 `private-data-intent-routing.md` 判断。

## 初始化、迁移与模式

已有开放域工程首次接入封闭域能力，且三项依赖事实均为 false 时，直接执行 `migrate_open_to_closed`，不调用 `ask_user_question`；存在外网 / 写库冲突时，先询问是否取消全部冲突能力，用户明确确认后才迁移。封闭域转开放域仍须先确认取消相关账号数据能力。问题按 routing reference 描述需保留或取消的能力与影响，不展示内部服务域术语；拒绝则结束本轮。此确认针对切换，不是新增 API 使用授权。

新项目进入封闭域时：

```bash
bash "${SKILL_DIR}/init.sh" /workspace/project/card-app --with opencard --opencard-service-domain closed
```

只有确认已有工程符合 `install-opencard.sh` 声明支持的最新模板结构，且本轮确实需要 OpenCard 时，才可补装：

```bash
bash "${SKILL_DIR}/scripts/install-opencard.sh" /workspace/project/card-app --service-domain closed
```

已有 `opencard/` 时保留 UI、Network 和业务实现。确需迁移 CardData 模块时，先完成兼容性检查和必要的切换确认，再按 `legacy-project-compatibility.md` 局部合并模块注册、路由与接口实现；不使用 `--reuse --force` 覆盖服务端业务或绕过兼容检查。

切回开放域时将 `config/card-routing.json` 的 `cardData.serviceDomain` 设为 `open`，并把 CardDataModule、`cardData.routes` 和接口目录统一迁回 `server/`。该字段是唯一模式配置；不得手工覆盖 SDK 构建派生标识，也不得通过 URL、请求参数、`initData` 或对话记忆切换模式。

## 数据契约与校验

- 开放域与封闭域共用同一字段契约，按 [Feed Schema 选择规则](feed-card-shell.md#选择-feed-schema)核对实际使用的 Schema；需要补齐本地 Schema 时使用 `${SKILL_DIR}/templates/taro/feed/custom-card-schema.json`。服务域由 `config/card-routing.json` 决定，`cardData.routes`、实际接口目录和构建派生模式必须一致。
- 写入 `feed/feed-card.json` 前先读取统一 Schema，写入后执行 `pnpm validate-feed-card`。
- `pnpm --dir opencard run build:pack` 后读取 `opencard/dist/app.json`，封闭域必须满足 `compileType="card"`、`cardRenderType="webview"` 和 `isClosedDomain=true`。
- 项目级 `pnpm verify` 前重新读取 `config/card-routing.json`、构建产物 `dist/app.json` 的 `isClosedDomain`、`cardData.routes` 和实际接口目录；不一致时先修复，不能带着部分迁移继续发布。

## 内嵌承载边界

普通 Taro 宿主 Network 使用 Taro client，普通业务接口仍在 `server/`，不消费封闭域标识、不请求或中转封闭域数据。封闭域 OpenCard Network 使用 OpenCard client，卡片初始化、刷新、提交后取数和个性化请求都在卡内访问 `closed-domain-server/`。禁止通过 URL、`initData`、宿主代理、缓存或持久化传递封闭域结果。开放域卡也可内嵌，不能由组件存在推断服务域。

用户明确要求内嵌 OpenCard，或封闭域结果及其派生 UI 需要在兴趣卡落地页呈现时，读取 `${SKILL_DIR}/references/microapp/miniapp-open-card.md` 并在宿主实际渲染 `MiniappOpenCard`；数据请求、处理和 UI 留在卡内。只生成 Feed 卡时不默认内嵌。承载当前工程时必须使用非空 `OPEN_CARD_ID` 和 `appId={OPEN_CARD_ID}`。

封闭域 OpenAPI 不再增加 Agent 侧使用确认：首次接入和后续新增能力均不调用 `ask_user_question` 询问是否允许使用，不等待或生成项目级 `accepted` 结果；按当前 OpenAPI 原子详情的服务域与接口要求直接实现。封闭域已支持的接口按原子详情透传平台委托令牌；需要用户授权的接口不支持。用户已明确拒绝相关数据使用时，停止该能力，不得用公开数据冒充原需求。

## 本地联调的鉴权失败

因平台身份、凭据或权限缺失导致封闭域接口鉴权失败时，Agent 只提示 warning，说明真实数据链路未验证；这类环境阻塞不能靠重复请求或修改业务代码恢复，不反复调用接口或重跑 verify。待平台鉴权条件恢复后再验证。

verify 通过或 HTTP 200 不代表真实数据读取成功。保留实际失败状态，不伪造凭据或用静态数据冒充成功；无关的静态检查和构建可继续。
