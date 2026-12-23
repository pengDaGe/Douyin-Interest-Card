# 服务端：流式对话调用

## 适用范围

当任务涉及以下任一内容时读取本文件：

- AI 流式对话
- SSE 增量消息
- 服务端代理模型流
- Node.js / NestJS / Express / Koa 的 stream endpoint

## 默认接口约定

当前默认网关流式路径按环境区分：

- `APP_ENV=DEV`：`POST https://open.douyin.com/dy_open_api/ai_platform/llm_gen/stream_generate/`
- `APP_ENV!=DEV`：`POST http://open-douyin-com.openapi.dyc.ivolces.com/dy_open_api/ai_platform/llm_gen/stream_generate/`

默认不要把基础域名声明成环境变量。开发态（`APP_ENV=DEV`）直接使用 `https://open.douyin.com`；线上态（`APP_ENV!=DEV`）按平台约定改写成云调用域名。环境判断按“`DEV` 即开发态，其余值都按线上态”处理。若业务项目对路径做了二次封装，以项目真实路由为准；但请求/响应形态应尽量保持一致。

## 优先实现方式

- 生成流式运行时代码前，必须先检查目标项目是否可用 `@open-dy/ai_coding_sdk/ai_platform_llm`；未完成检查前，不要读取或套用 fallback 示例。
- 运行时流式模型调用优先使用 npm 包 `@open-dy/ai_coding_sdk/ai_platform_llm`。
- 推荐直接使用：
  - `AIPlatformLLMClient.streamGenerate()`
  - 或便捷函数 `streamGenerate()`
- 只有项目明确无法引入该包、或 SDK 当前能力不能覆盖业务场景时，才补写底层 `fetch` / SSE 解析逻辑。
- 如果进入 fallback，生成到业务目录的文件名、类名、函数名都必须显式带 `fallback` 语义；后续若依赖升级到可用 SDK，必须优先回切到 SDK 实现。
- 即使使用 SDK，服务端仍然要负责把下游事件代理成业务自己的 SSE 响应，并补齐 `X-Accel-Buffering: no` 等响应头。

## 服务端实现原则

1. 服务端负责拼装模型请求、附带鉴权 header、设置超时，并把下游 SSE 归一成业务自己的流式帧后再返回前端；不要把 SDK 原始 `AIPlatformEvent` JSON 直接暴露给聊天 UI。
2. 不要让前端直接持有网关 access token。
3. 服务端对下游错误做一层业务归一化；如果下游在首帧前失败，直接返回普通 JSON 错误；如果已经开始 SSE，则补发 `gateway-error` 或业务定义的错误事件。
4. 请求体验证重点：
   - `messages` 非空
   - `model_tenant` 非空
   - `model_key` 非空
   - `model_key` 必须来自显式模型配置，如 `model_key` 或 `ModalInfoList[].model_key` 或 skill 中明确的兜底 model_key；不要从 `<tool id="...">`、tool id、展示标签或模型中文名里截取
5. 如果上下文里已经有 `client_key`、`access_token`、租户信息或用户身份，优先从服务端上下文读取，不要要求前端重复传敏感字段。
6. token 注入方式按环境区分：
   - 开发态（`APP_ENV=DEV`）直调 OpenAPI 时，优先从 `token` / `delegateToken` / `x-dy-delegatetoken` 读取，并透传到请求头 `access-token`
   - 线上态（`APP_ENV!=DEV`）调用时，优先复用平台/运行时已有的鉴权注入链路，不要在业务代码里重复写死 token
7. 流式接口服务端下游请求超时默认设置为 `120_000ms`。如果直接使用 SDK，优先通过 `AIPlatformLLMClient` 的 `streamTimeoutMs` 或同类调用参数覆盖；如果项目有统一 HTTP client 或网关代理默认短超时，也必须在流式调用处显式覆盖。
8. 服务端输出 SSE 时，响应头除了常规的 `Content-Type: text/event-stream`、`Cache-Control: no-cache` 等之外，还必须补 `X-Accel-Buffering: no`，避免线上代理层缓冲导致前端在流结束后才一次性收到全部 chunk。

## 推荐文件结构

```text
src/
  services/
    ai-platform.service.ts
  controllers/
    ai-platform.controller.ts
  utils/
    sse.ts
```

## 推荐调用链

```text
前端 -> 本服务 /api/ai-platform/stream
     -> 本服务做参数校验 / token 透传 / SSE 转发
     -> AIPlatformLLMClient.streamGenerate() 或 streamGenerate()
     -> SDK 内部按 APP_ENV 选择网关域名并发请求
     -> 服务端解析/透传 SSE
     -> 前端按 event + data 渲染
```

## 请求字段约定

- HTTP header 至少包含：
  - `Content-Type: application/json`
  - `Accept: text/event-stream`
  - `access-token`：仅 `APP_ENV=DEV` 直调 OpenAPI 时由服务端透传；`APP_ENV!=DEV` 依赖平台注入链路
- `stream_generate` 请求体使用 snake_case：
  - `messages`
  - `model_tenant`
  - `model_key`
  - `params`
  - `tools`
  - `extra`
- `messages` 内的新增字段按 upstream 对齐：
  - `role`：示例值 `system` / `user` / `assistant` / `tool`
  - `content`：纯文本内容；和 `parts` 通常二选一
  - `parts`：多模态内容列表
  - `parts[].mime_type`
  - `tool_calls`
  - `tool_call_id`
  - `tool_name`
  - `reasoning`
- `parts[]` 的常见字段：
  - `type`：内容类型，示例枚举值 `TEXT=1`、`IMAGE_URL=2`、`AUDIO_URL=3`、`VIDEO_URL=4`、`FILE_URL=5`
  - `text`：文本内容
  - `url`：多模态资源 URL
  - `data`：base64 或 data URL 小文件内容
  - `mime_type`：资源 MIME 类型，例如 `image/png`
- `params` 内的新增字段按 upstream 对齐：
  - `temperature`
  - `max_tokens`
  - `top_p`
  - `stop`
  - `frequency_penalty`
  - `presence_penalty`
  - `thinking_type`
  - `reasoning_effort`
- `tools[]` 的字段：
  - `name`
  - `description`
  - `parameters`：JSON Schema 字符串

## 事件处理建议

- 服务端对前端输出的 SSE 应优先使用稳定的业务帧结构，例如：

  ```json
  {"type":"delta","content":"你好"}
  {"type":"done"}
  {"type":"error","message":"gateway_error"}
  ```

- 不要把 `AIPlatformEvent`、`payload`、`data.event`、`reasoning` 等原始对象直接 `JSON.stringify` 后作为聊天气泡内容展示。
- 若服务端仍保留标准 SSE 外壳，优先保留 `id`、`event`、`data`；其中 `data` 统一放业务帧 JSON string。
- 如果下游结束，补 `done`
- 如果下游异常且流已开始，补 `gateway-error`
- 服务端可在读取下游流时按 chunk 打印 `id`、`event`、`data` 或解析后的 payload 日志，便于排查增量消息内容；但日志和对前端输出协议是两层概念，不要混用。
- 若需要从 SDK 事件中提取增量文本，取值顺序必须优先按结构化字段读取，而不是直接把整个对象转字符串：
  1. `event.payload?.event?.content`
  2. `event.payload?.event?.parts[]` 中 `type=TEXT` 或存在 `text` 的片段
  3. 兼容旧结构时，再兜底 `event.data` 反序列化后的 `payload.event`
- `reasoning` 默认不直接展示在普通聊天回答气泡里。除非需求明确要求“思维链/推理过程”独立展示，否则应忽略或单独存到调试字段。

## 超时与中断

- 对下游 `fetch` / HTTP client 增加超时控制，流式接口默认 `120_000ms`
- 前端调用本服务流式接口时，超时必须服从宿主网络层上限；小程序 `Cloud.callContainer` 或封装了该能力的网络层，`params.init.timeout` 不得超过 `60_000ms`，不要把服务端下游的 `120_000ms` 透传到底层平台 API
- 前端断开连接时，服务端应尽量中止下游请求
- 服务端不要一次性把整条流收完再返回，这会破坏流式体验
- 如果项目部署在线上网关或 Nginx 代理后面，优先检查响应是否已携带 `X-Accel-Buffering: no`；缺少该 header 时，前端通常会表现为“流结束后整体上屏”

## 权限与审计

- 如果业务依赖 `client_key`、应用身份或用户身份，先在服务端完成与当前业务直接相关的上下文校验，再向下游发起流式调用
- 不要把 `check_model_permission` 实现到最终流式服务端代码里。该接口只用于 agent 在生成代码前做前置判断，不属于 `/api/ai-platform/stream` 或其他运行时链路。需要预检查时，由 agent 执行固定脚本 `${SKILL_DIR}/scripts/check-model-permission.sh`，按参数传入 `--micro-appid`、`--model-tenant`、`--model-key`；如当前上下文需要额外鉴权头，再补 `--header 'Header-Name: value'`，不要让 agent 自己拼 `POST` 请求。
- 日志里避免直接打印完整 token、完整 prompt 或大段多媒体 base64

## 实现参考

需要 TypeScript 示例时，默认读取：

- `${SKILL_DIR}/examples/server/ai-platform-service.sdk.example.ts`

只有在完成 SDK 可用性检查且确认 SDK 不可用时，才允许读取：

- `${SKILL_DIR}/examples/server/ai-platform-service.http-fallback.example.ts`

重点看其中：

- 如何从 npm 包导入 `AIPlatformLLMClient`
- 如何调用 `streamGenerate()`
- 如何把 SDK 产出的事件代理成业务 SSE 响应
