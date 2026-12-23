---
name: douyin-interest-card-capability
description: 当创中兴趣卡及其小程序落地页需要查找、选择并正确调用客户端 API、组件或服务端 OpenAPI 时使用；按运行场景阅读外场能力索引，选择适用能力并查阅调用说明、Taro 示例和授权要求。仅用于含 .dycard/project.json 的抖音兴趣卡工程。
---

# 创中兴趣卡能力使用指南

本 Skill 只提供外场创中兴趣卡落地页和创中 OpenCard 卡片所需的能力资料。按代码运行位置选择场景，再阅读能力索引、组合流程（Flow）和调用详情。

## 路径约定

- 先解析本文件的绝对路径，并把所在目录记为 `SKILL_DIR`。
- 所有索引和详情路径都基于 `SKILL_DIR` 解析。
- `detail` 是相对所在索引文件的路径。以索引文件所在目录为基准，解析为绝对路径后读取。

## 信息使用顺序

1. 开发和生成代码时，以本 Skill 的场景索引、Flow、原子能力详情、OpenCard 运行时约束和组件规则为直接依据。原子详情已经整合当前场景的参数、返回值、限制、Taro 写法、授权前置条件和验证方法。
2. 原子详情中的官网链接用于来源追溯，不作为每次开发的必读入口。
3. 只有当前资料缺少完成开发所需的字段、实例方法、错误信息或版本说明，或者代码按详情实现后仍出现无法解释的编译、运行时差异时，才二次查询对应官网文档。
4. 二次查询只补充或核对信息差异；Taro 调用方式、OpenCard 支持范围、工程封装和场景限制仍以本 Skill 的资料为准。发现官网与当前资料不一致时，记录具体差异并按当前运行场景验证，不直接用官网原生小程序示例覆盖现有实现。

## 场景与入口

| 场景 | 能力类型 | 检索入口 |
| --- | --- | --- |
| 兴趣卡小程序落地页 | 客户端 API | `${SKILL_DIR}/references/microapp/api/capability-index.json` |
| 兴趣卡小程序落地页 | 组件 | `${SKILL_DIR}/references/microapp/component/capability-index.json` |
| 兴趣卡小程序落地页（外场） | 服务端 OpenAPI | `${SKILL_DIR}/references/microapp/openapi/external/capability-index.json` |
| 兴趣卡小程序落地页 | Flow | `${SKILL_DIR}/references/microapp/flow-index.json` |
| OpenCard 兴趣卡卡片 | 客户端 API | `${SKILL_DIR}/references/opencard/api/capability-index.json` |
| OpenCard 兴趣卡卡片 | 组件 | `${SKILL_DIR}/references/opencard/component/capability-index.json` |
| OpenCard 兴趣卡卡片 | 组件公共规则 | `${SKILL_DIR}/references/opencard/component-guide.md` |
| OpenCard 兴趣卡卡片 | 服务端 OpenAPI | `${SKILL_DIR}/references/opencard/openapi/capability-index.json` |
| OpenCard 兴趣卡卡片 | Taro 运行时调用约束 | `${SKILL_DIR}/references/opencard/runtime.md` |
| OpenCard 兴趣卡卡片 | Flow | `${SKILL_DIR}/references/opencard/flow-index.json` |

兴趣卡小程序落地页使用 `microapp`；兴趣卡卡片使用 `opencard`，并以 OpenCard 子集作为支持范围。

**卡片 OpenAPI 使用限制**：OpenCard 不支持用户授权。封闭域接口通过 `CallOptions.delegateToken` 透传平台提供的委托令牌；其他需要用户授权获取 token 的接口在卡片中不可使用。索引中的 `constraints.supported` 明确表示卡片是否支持该接口，`false` 时读取 `unsupported_reason` 并停止使用，不生成调用代码。

## 使用流程

1. 根据目标代码运行位置确定 `microapp` 或 `opencard`。
2. 阅读该场景的 `flow-index.json` 和相关能力类型的 `capability-index.json`，根据用途、输入输出和使用限制选择能力。索引较大时可按 `domain` 分段阅读；工具输出截断时继续读取剩余内容。
3. 读取选中项的 `detail`。使用 Flow 时，先读流程说明，再从同场景能力索引中找到 `capability_ids` 对应的详情；按需读取 `optional_capability_ids`。实现时遵循流程中的调用顺序、参数传递和分支处理。
4. OpenCard 客户端 API 还要先读 `${SKILL_DIR}/references/opencard/runtime.md`；OpenCard 组件还要先读 `${SKILL_DIR}/references/opencard/component-guide.md`，再读取命中组件的原子详情。
   页面存在实际小程序跳转时，还需读取配套生成 Skill `douyin-interest-card-generate` 的 `references/opencard/api.md` 中“小程序跳转预加载”章节；无跳转不生成预加载。
5. 按详情中的调用顺序、参数、前置条件和分支实现；服务端 OpenAPI 使用 `@open-dy/ai_coding_sdk/openapi`。仅在“信息使用顺序”规定的条件下二次查询官网。
6. `microapp` OpenAPI 的 `constraints.authorization_entry` 为 `tt.showDouyinOpenAuth` 且 `constraints.miniapp_auth.supported` 为 `true` 时，读取对应用户授权 Flow；`requires_user_auth` 为 `true` 但 `miniapp_auth.supported` 为 `false` 时，不生成小程序授权代码，按原子详情说明当前授权入口限制。
7. `opencard` OpenAPI 先检查 `constraints.supported`；为 `false` 时说明 `unsupported_reason`，不生成调用。为 `true` 且 `constraints.service_domain` 为 `closed` 时，读取 `${SKILL_DIR}/references/opencard/closed-domain-openapi.md`，读取入口请求的 `x-dy-delegatetoken` 并通过 `CallOptions.delegateToken` 传入 SDK。
8. 成功和失败分支分别使用 `console.log`、`console.error` 输出真实结果；日志不得包含凭证或 token。

## 选择规则

- 用户信息先按用途选择：仅展示当前用户头像或昵称时使用 `open-data`；业务代码需要读取当前用户资料时使用 `tt.getUserProfile`；同时获取用户信息和手机号且小程序已开通白名单时使用 `button-getUserTotalInfo`。只有需求明确指向服务端、`open_id`、用户公开资料或主页/粉丝/评论等数据统计时才选择 OpenAPI，禁止仅因命中 `user_profile`、`ma.user.data` 等 scope 字样改走 OpenAPI。
- 一个需求可组合多个能力。参数、返回值和实例方法以当前场景的详情为准；信息缺失时按“信息使用顺序”查证。
- 先按目标代码形态进入 `api`、`component` 或 `openapi` 目录，再检索该类型的索引。
- 一个原子能力详情只说明自身调用方式；组合流程通过能力 ID 引用多个原子能力，原子能力索引保持独立。
- 落地页 `microapp` 与卡片 `opencard` 分别维护自己的 Flow 索引和 Recipe；不要跨场景读取，也不要在原子索引中反向维护 Flow。
- `microapp` 用户态 OpenAPI Flow 由 `constraints.authorization_entry` 和 `constraints.miniapp_auth.supported` 匹配；仍需读取具体 OpenAPI 原子详情中的 `scope` 与 `miniapp_auth.scene`。
- OpenAPI 使用当前索引和原子详情中的方法名；遇到 `parseVideoInfo`、`getIndustryMusic`、`getIndustryItem`、`getIndustryAuthor`、`getIndustryChallenge` 等旧名称时，重新检索对应的当前能力。
- OpenAPI 服务端调用失败时返回明确错误结构，前端展示错误并保留恢复路径。
- 未找到适用能力时，说明已查阅的索引、缺少的信息或明确的使用限制。

## 交付检查

- 场景选择正确：`microapp` 或 `opencard`。
- 能力类型选择正确：`api`、`component` 或 `openapi`。
- 已读取索引命中项对应的单能力详情。
- 多步需求已读取命中的 Flow recipe，并落实调用顺序、数据传递、分支、状态和清理。
- 代码使用详情中的 Taro 或服务端 SDK 调用方式。
- OpenAPI 按当前场景的原子详情校验调用凭证。
- `microapp` 需要用户授权时，确认 `miniapp_auth.supported` 为 `true`，并将 `constraints.scope` 传入 `scopeList`。
- `opencard` 只使用 `constraints.supported: true` 的接口；封闭域能力使用入口请求提供的委托令牌。
- 客户端 API 和组件落实最低基础库等前置条件。
- 已通过编译或类型检查；可运行调用已通过控制台输出核对成功、失败或事件结果。
- 小程序页面保存图片时，按 `microapp-canvas-save-image` Flow 检查图片文件、保存结果和失败重试，并说明浏览器或真机上的验证结果。
