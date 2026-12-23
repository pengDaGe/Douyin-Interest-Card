---
name: 'douyin-interest-card-llm'
description: '指导生成 AI 平台流式/非流式对话、图片生成、视频生成与任务查询的前后端调用代码。用户要接入这些 AI 能力时使用。仅用于含 .dycard/project.json 的抖音兴趣卡工程。'
---

# AI Platform LLM Skill

## CLI 本地模式

由 `interest-card-cli` 安装、且当前目录存在 `.dycard/project.json` 时，先读 `douyin-interest-card-cli`。本地没有平台注入的模型信息，下文流程按这里调整：

- 本地拿不到 `ModalInfoList`。文本对话（流式 / 非流式）直接用下文的固定兜底模型。
- 图片生成、视频生成和视频任务查询必须由创作者在网页端输入框 @ 模型。本地不要猜模型，也不要写实际调用代码；按下文固定文案告诉创作者，或在创作者同意后用 `interest-card-cli reply` 交给平台 Agent 接入。
- 本地拿不到 `micro_appid`，也访问不到权限校验服务，所以不要执行 `check-model-permission.sh`。固定兜底文本模型跳过这一步；代码 push 后用 `interest-card-cli logs --errors --json` 和 `interest-card-cli browser` 截图确认调用真的成功，失败时如实告诉创作者当前应用可能无权调用该模型。
- `node_modules` 不同步到本地。检查 SDK 可用性时读 `server/package.json` 和锁文件；缺 `@open-dy/ai_coding_sdk` 时用 `interest-card-cli deps add @open-dy/ai_coding_sdk --target server --json` 安装，不要直接进入 fallback。

## 定位

本 skill 用来指导 agent 编写前后端代码，接入和调用 AI 平台基建模型能力。

本 skill **只覆盖底层模型调用**，不覆盖 AI 平台应用、智能体、Agent 或 workflow 的 `chat_outer` 调用。若用户明确给出 `agent_id`、`workflow_id`，或明确说明要接 AI 平台智能体 / Agent / workflow，必须立刻停止套用本 skill 里的 `ModalInfoList -> model_key -> check-model-permission.sh` 流程，改走应用 / workflow 配置获取流程。

这里的“AI 平台基建模型”包括通过 AI 平台网关暴露的流式/非流式大模型对话、图片生成、视频生成与任务查询等能力。本 skill 的重点是指导服务端封装、前端消费、请求响应字段、SSE 处理和任务轮询等接入代码，而不是只描述接口名称

覆盖四类场景：

- 流式对话（SSE）
- 非流式对话
- 图片生成（同步返回）
- 视频生成（提交任务后异步查询）

根 `SKILL.md` 优先负责说明能力边界、资源路径、场景路由、标准工作流和跨场景硬约束。具体接口细节、示例代码和实现片段仍应按需读取 `references/` 和 `examples/`，不要只依赖根文档直接落代码。

## 路径约定

- 先解析当前文件绝对路径，并将其所在目录记为 `SKILL_DIR`。
- skill 内所有引用路径都使用绝对路径，例如 `${SKILL_DIR}/references/server/streaming.md`。
- 除非用户明确要求修改 skill 本身，否则不要改动其他 skill 目录。

## 资源清单

| 资源                                                            | 用途                                               | 读取时机                                    |
| --------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------- |
| `${SKILL_DIR}/references/server/streaming.md`                   | 服务端流式对话调用规范、SSE 代理模式、错误处理     | 需求涉及流式对话时必读                      |
| `${SKILL_DIR}/references/server/generate-and-media.md`          | 服务端非流式对话、图片生成、视频生成与任务查询规范 | 需求涉及非流式/图片/视频时必读              |
| `${SKILL_DIR}/references/server/model-constraints.md`           | 按 `ModelKey` 区分的模型参数限制与校验策略         | 已知模型且需要参数校验/限制判断时读取       |
| `${SKILL_DIR}/scripts/check-model-permission.sh`                | 固定模型权限预检查脚本                             | 模型配置确认后、开始写代码前必执行          |
| `${SKILL_DIR}/examples/server/ai-platform-service.sdk.example.ts` | 服务端 TypeScript 主示例：基于 npm 包统一封装四类调用 | 需要写服务端代码时默认读取                  |
| `${SKILL_DIR}/examples/server/generate-text.sdk.example.ts` | 主示例依赖的非流式文本提取与错误分类 helper | 复制主示例时一并复制；SDK 非流式文本或 JSON 业务必读 |
| `${SKILL_DIR}/examples/server/ai-platform-service.http-fallback.example.ts` | 服务端 TypeScript fallback 示例：仅 SDK 不可用时参考 | 仅在完成 SDK 检查且确认不可用后才读取       |
| `${SKILL_DIR}/references/frontend/usage.md`                     | 前端流式接入规范、状态管理、SSE 消费               | 需求涉及前端流式页面、hooks、service 时必读 |
| `${SKILL_DIR}/examples/frontend/ai-platform-client.example.tsx` | 前端 TypeScript 示例：对话、图片、视频任务调用     | 需要写前端代码时读取                        |

## 场景路由

先判断任务属于哪一类，再做最小必要加载。

| 场景       | 触发词/信号                                             | 必读资源                                                                               |
| ---------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 流式对话   | SSE、stream、流式聊天、打字机输出、增量消息             | `references/server/streaming.md`；涉及前端再读 `references/frontend/usage.md`          |
| 非流式对话 | generate、一次性返回、普通对话、同步回答                | `references/server/generate-and-media.md`；涉及前端再读 `references/frontend/usage.md` |
| 图片生成   | image_generate、文生图、图片生成、同步图片返回          | `references/server/generate-and-media.md`；涉及前端再读 `references/frontend/usage.md` |
| 视频生成   | video_generate、视频任务、异步任务 ID、query_video_task | `references/server/generate-and-media.md`；涉及前端再读 `references/frontend/usage.md` |
| 全链路接入 | 既要服务端封装又要前端页面/SDK                          | 读取相关服务端/前端 reference，并按需参考两个 `.ts` 示例                               |

如果用户只要求其中一种能力，不要把所有 reference 全量打开。

如果用户要求参数校验、参数限制、某个 `ModelKey` 是否支持某能力，或需要根据 `ModalInfoList` / `ModelKey` 做模型分发策略，再读取 `references/server/model-constraints.md`。普通接口封装不要默认读取模型限制文件。

## 标准工作流

### 1. 调用类型识别
1. 先识别用户要接入的是流式对话、非流式对话、图片还是视频任务。
2. 按上面的“场景路由”读取最小必要 reference，不要只靠根文档直接写代码。
3. 若当前需求明确是 AI 平台智能体 / Agent / workflow：
   - `agent_id`、`workflow_id`、工具名、应用名都**不是** `model_key`
   - 禁止读取 `ModalInfoList` 去反推 Agent / workflow 的底层模型
   - 禁止执行 `${SKILL_DIR}/scripts/check-model-permission.sh`
   - 必须改走平台“获取 AI 应用信息”类工具获取 `api_key`、`tenant_space`、`workflow_config` 等配置；若平台已提供明确工具名（例如 `get_ai_agent_info_1779609343129`），必须直接调用该工具，而不是假设存在 skill 内脚本
   - 本 skill 到此为止，不再继续下面的底层模型工作流

### 2. 模型配置确认与权限校验
3. 开始编写模型调用代码前，先检查用户输入或上下文中是否已提供可用的模型配置。优先读取 `ModalInfoList`，但不要假设所有场景都一定会提供它。
4. 如果当前既没有可用的 `ModalInfoList`，也没有明确的单模型配置（至少包含 `model_key`、`model_tenant` / `tenant`），先按第 1 步识别出的调用类型分流处理：
   - 流式文本 / 非流式文本：允许使用固定兜底模型。且只能使用这一组常量：`model_tenant=all`、`model_key=doubao-seed-2.0-lite-260215`。
   - 图片生成 / 视频生成 / 视频任务查询：必须停止继续输出，并直接向用户返回固定文案：`接入 AI 能力前需要先指定模型。请在输入框中 @ 对应模型后，重新发起请求`
   - 除上述文本固定兜底外，不要根据 `model_name`、模型用途、历史上下文、tool id、展示标签或其他字符串反推、映射、清洗出别的模型。
5. 用户消息、系统注入内容或工具编排信息里的 `<tool id="...">`、tool id、tool name、模型展示名、标签名都不是运行时 `model_key`。禁止从诸如 `<tool id="all_gpt-image-2">`、`all_mdl_xxx` 这类字符串中截取、推断、清洗或映射出 `model_key` / `model_tenant`。
6. `ModalInfoList` 是一个结构体数组，每个元素包含：
   - `model_key`
   - `tenant`
   - `model_name`
   - `genType`
   其中 `genType` 表示模型生成内容类型，如：`video`（视频）、`image`（图片）以及空值（文字类型）。
   示例：`[{"model_key":"seedream-3.0","tenant":"all","model_name":"图片生成模型"},{"model_key":"doubao-seed-1-6-thinking","tenant":"douyin","model_name":"推理模型"}]`
7. 涉及多模型选择时，先基于 `ModalInfoList` 选出当前要接入的模型；其中 `ModalInfoList[].tenant` 就是后续权限校验和接口调用里使用的 `model_tenant`。
8. 在当前目标模型的 `model_key`、`model_tenant` 齐备后，agent 必须执行固定脚本 `${SKILL_DIR}/scripts/check-model-permission.sh` 做模型权限校验，不再自行构造 `POST` 请求。调用形式为：`bash "${SKILL_DIR}/scripts/check-model-permission.sh" --micro-appid "<client_key_or_app_id>" --model-tenant "<model_tenant>" --model-key "<model_key>"`；其中 `micro_appid` 来自应用身份字段（如 `client_key` / `app_id`）。若当前上下文还需要额外鉴权头，再按脚本参数补充 `--header 'Header-Name: value'`。
9. 这一步权限校验只用于 agent 在“开始编写/修改模型调用代码之前”做前置判断，不属于最终业务运行时逻辑，禁止把它封装进运行时 SDK 主调用链路。
10. 如果模型权限校验失败，**必须**停止继续输出模型调用代码，直接告知用户“当前应用无法调用该模型，建议切换其他模型”或同等语义的明确信息。
11. 权限校验通过后，再按下面的“模型调用代码编写规范”进入 SDK 主路径或 fallback。

### 3. 模型调用代码编写
12. 进入具体编码阶段后，先在“模型调用代码编写规范”里完成 SDK 可用性检查，再决定走 SDK 主路径还是 fallback；不要在工作流里再单独维护一套分流规则。
13. 如果需要做参数限制判断、按 `ModelKey` 做策略分发，或根据模型能力决定图片/视频/文本参数，再读取 `references/server/model-constraints.md`；不要把某个模型的限制写成所有模型通用规则。
14. token 来源、环境区分、SSE 代理、超时、前后端职责边界等跨场景要求统一以“通用规范”和对应 `references/` 为准。
15. 如果用户项目已有网络层、鉴权层、错误码包装或 SSE 适配器，先贴合现有模式，再局部改造。

## 模型调用代码编写规范

本节只回答一件事：**在模型配置确认和权限校验通过后，模型调用代码该如何先做 SDK 可用性检查，再决定走 SDK 主路径还是手写 fallback**，并按这个顺序阅读：

1. 先完成 SDK 可用性检查，决定走 SDK 主路径还是 fallback
2. 再按检查结果落地具体的模型调用代码

### SDK 使用硬性准入条件

在模型配置确认与权限校验通过后、开始落运行时代码前，必须检查当前目标项目是否已安装并可导入：

- `@open-dy/ai_coding_sdk/ai_platform_llm`

必须通过读取目标服务端 `package.json`、锁文件、`node_modules` 实际安装产物、类型声明或等价的类型探查，确认以下导出至少命中其一：

- `AIPlatformLLMClient`
- `streamGenerate`
- `generate`
- `generateImage`
- `generateVideo`
- `queryVideoTask`
- `waitVideoTask`

若 SDK 可用，必须使用 SDK 实现运行时模型调用。禁止直接手写 `fetch`、手写网关域名映射、手写 OpenAPI 路径请求。

只有在完成 SDK 可用性检查并确认以下任一情况时，才允许进入手写 fallback：

- 项目未安装 `@open-dy/ai_coding_sdk`
- `@open-dy/ai_coding_sdk/ai_platform_llm` 子路径不可导入
- 需要的导出不存在
- 当前 SDK 能力无法覆盖目标需求

进入 fallback 时，必须同时满足：

- 只读取 `${SKILL_DIR}/examples/server/ai-platform-service.http-fallback.example.ts`
- fallback 代码、类名、文件名都必须显式带 `fallback` / `http-fallback` 语义，不要以通用生产命名（如 `AIPlatformGatewayClient`）直接落到业务正式目录
- 在代码注释中说明为何不能使用 SDK
- 在最终交付总结中说明 fallback 原因
- 如果后续依赖升级、重装或切换到包含 `./ai_platform_llm` 的 SDK 版本，必须重新执行 SDK 检查，并优先从 fallback 回切到 SDK

### 代码落地

1. 若 SDK 可用，运行时调用必须按以下方式落地：
   - 流式对话：`AIPlatformLLMClient.streamGenerate()` 或 `streamGenerate()`
   - 非流式对话：`AIPlatformLLMClient.generate()` 或 `generate()`
   - 图片生成：`AIPlatformLLMClient.generateImage()` 或 `generateImage()`
   - 视频提交：`AIPlatformLLMClient.generateVideo()` 或 `generateVideo()`
   - 视频查询：`AIPlatformLLMClient.queryVideoTask()` 或 `queryVideoTask()`
   - 视频轮询：`AIPlatformLLMClient.waitVideoTask()` 或 `waitVideoTask()`
2. 业务服务端只负责：
   - 参数校验
   - token / `delegateToken` 透传
   - 日志记录
   - 错误结构归一化
   - SSE 业务事件转发
3. 需要示例代码时，默认读取 `${SKILL_DIR}/examples/server/ai-platform-service.sdk.example.ts`；复制主示例时必须一并复制其依赖 `${SKILL_DIR}/examples/server/generate-text.sdk.example.ts`。SDK 非流式文本或 JSON 业务读取并复用该 helper，按 `generate-and-media.md` 的文本契约验收。只有在完成 SDK 检查失败后，才允许读取 fallback 示例。
4. SDK 可用时，业务运行时代码禁止自行实现：
   - `/dy_open_api/ai_platform/llm_gen/stream_generate/`
   - `/dy_open_api/ai_platform/llm_gen/generate/`
   - `/dy_open_api/ai_platform/llm_gen/image_generate/`
   - `/dy_open_api/ai_platform/llm_gen/video_generate/`
   - `/dy_open_api/ai_platform/llm_gen/query_video_task/`
   - 自定义 `getGatewayOrigin`
   - 自定义 `postOpenApi`
   - 自定义 OpenAPI 域名 DEV/线上映射
5. 只有在 SDK 检查失败或能力不足时，才允许进入 fallback，并且 fallback 代码必须放在明确命名的 fallback 文件里；不要把 fallback client 以通用正式命名直接沉淀到业务目录。
6. 若后续依赖升级后 SDK 已可用，必须优先从 fallback 回切到 SDK。



## 通用规范

- 默认由服务端持有网关调用凭据和超时配置；开发态（`APP_ENV=DEV`）使用 `https://open.douyin.com`，线上态（`APP_ENV!=DEV`）使用平台映射后的云调用域名，前端不要直出敏感 token。
- 前端无论什么环境都应优先调用本业务服务的 `/api/ai-platform/*` 接口；开发/线上两套网关域名、鉴权注入和 token 处理差异由服务端承接，不要让前端直接拼 AI 平台 OpenAPI 地址。
- 服务端图片生成和流式接口的下游请求超时默认设置为 `120_000ms`。前端超时必须服从宿主网络层上限：小程序 `Cloud.callContainer` 的 `params.init.timeout` 最大为 `60_000ms`；如果需要更长等待，应由服务端承接长耗时调用，前端通过任务状态、轮询或可恢复的错误态展示。
- 涉及多模型选择时，统一按 `ModalInfoList` 处理。`ModalInfoList` 中每个元素包含 `model_key`、`tenant`、`model_name`；其中 `tenant` 对应后续调用时使用的 `model_tenant`，不要只按单模型输入编写逻辑。
- 图片 / 视频场景在用户完成模型选择前，禁止继续编写、保留或默认生成实际模型调用联调逻辑；最多只允许保留接口占位、参数注释、环境变量读取骨架或 `TODO`。文本场景命中固定兜底时可直接继续后续流程。
- 实际模型调用所需 token，优先从相关字段中获取，例如请求头显式传入的 `x-dy-delegatetoken`，或项目上下文中已有的委托 token 字段。
- 不要把 token 写死在代码里；如果当前上下文没有可用 token，也不要伪造默认值。
- 开始编写模型调用代码前，必须先做模型权限校验。由 agent 执行固定脚本 `${SKILL_DIR}/scripts/check-model-permission.sh`；按实际上下文传入 `--micro-appid`、`--model-tenant`、`--model-key`，其中 `micro_appid` 来自应用身份信息（如 `client_key` / `app_id`）。如需补充请求头，统一通过脚本的 `--header 'Header-Name: value'` 参数传入，不要让 agent 再自行拼接 `curl` 或手写 `POST` 请求。
- 这条权限校验是 agent 生成代码前的前置步骤，不是最终运行时代码的一部分。不要把 `check_model_permission` 接口实现到生成出来的 controller、service、route、server action 或任何线上请求链路里。
- 不要把这条权限校验当成运行时 SDK 能力去调用或封装；它属于 agent 在生成阶段执行的显式预检查动作。
- 模型权限校验的固定脚本已经内置请求地址和请求体结构；除脚本参数要求的字段外，不要额外构造 `Base` 或让 agent 在执行阶段重复拼装请求体。
- 权限校验通过后，后续模型调用接口应继续复用同一 token 来源；如果是开发态（`APP_ENV=DEV`）直调 OpenAPI，按项目约定把 token 透传到 `access-token` 请求头。
- 如果权限校验结果显示应用不能调用目标模型，不要继续生成后续接入代码；直接中止并明确告知用户当前应用无权调用该模型。
- 模型调用域名不要为了“通用化”额外引入 `baseUrl` / `OPENAPI_BASE_URL` / `.env` 变量；直接按环境套用固定映射逻辑即可。
- 线上态（`APP_ENV!=DEV`）调用时，优先复用平台/运行时已注入的鉴权链路；同时按平台约定把 `open.douyin.com` 等开放平台域名改写成云调用域名，不要在业务代码里额外实现“再换一次 token”或再写一套固定 token 注入逻辑。

- 流式场景优先采用“服务端代理 SSE -> 前端消费业务流”的模式，避免前端直接处理鉴权和跨域细节。
- 服务端返回 SSE 时，除 `Content-Type: text/event-stream` 等常规响应头外，必须补 `X-Accel-Buffering: no`，避免 Nginx/网关缓冲导致前端在流结束后才整体上屏。
- 非流式、图片生成、视频任务查询统一做错误码归一化，不要把底层错误原样泄漏给 UI。
- 视频生成必须明确分成两步：`GenerateVideo` 提交任务，`QueryVideoTask` 轮询或查询结果。
- 视频生成前端只负责提交任务和查询状态，不要用一个超过容器上限的长请求等待最终视频；轮询间隔和总时长由业务 service 控制。
- 前端代码只处理 UI 状态和用户交互；请求拼装、SSE 解析、轮询退避应优先放在 service 层。
- 最终生成出来的前后端代码只保留实际模型调用链路，不要额外生成 `check_model_permission` 的运行时接口封装、controller endpoint 或服务端预检查逻辑。

## 交付前检查

- 已按场景读取对应 `references/`，而不是只修改根 `SKILL.md`。
- 服务端代码已把流式、非流式、图片、视频任务边界拆清楚。
- 已完成 SDK 可用性检查，并在工作过程里保留检查证据（如 `package.json`、导出探查、类型声明命中）。
- 若 SDK 可用，运行时模型调用已通过 npm 包 `@open-dy/ai_coding_sdk/ai_platform_llm` 实现；不要重复实现一套底层网关 client。
- 若进入 fallback，已明确说明 SDK 不可用或能力不足的原因，并只参考 `ai-platform-service.http-fallback.example.ts`。
- 生成出来的运行时代码里没有调用 `check_model_permission`，权限校验只存在于 agent 的生成前判断流程中。
- 前端代码已区分同步返回与异步轮询。
- 服务端图片生成和流式下游超时已显式设置为 `120_000ms`；小程序前端容器调用超时未超过 `60_000ms`。
- 生成代码已显式区分 `APP_ENV=DEV` 与 `APP_ENV!=DEV` 两类分支。
- 示例代码仍是 TypeScript，且可以直接作为项目接入模板进行裁剪。

### SDK 合规自检

交付前必须执行或等价完成以下检查：

```bash
rg "AIPlatformLLMClient|streamGenerate|generateImage|generateVideo|queryVideoTask|waitVideoTask|@open-dy/ai_coding_sdk/ai_platform_llm" server/src
```

若 SDK 可用，上述搜索必须至少命中当前 AI 服务实现文件。不要把项目里无关的普通 `generate(...)` 调用当成 SDK 已正确接入的证据。

```bash
rg "open\\.douyin\\.com|open-douyin-com\\.openapi\\.dyc\\.ivolces\\.com|/dy_open_api/ai_platform/llm_gen|getGatewayOrigin|postOpenApi" server/src
```

若 SDK 可用，上述搜索不应命中业务运行时代码；只有明确命名为 fallback 的文件允许出现。不要把项目里与 AI 平台无关的通用 `fetch()` 调用直接判定为违规。
