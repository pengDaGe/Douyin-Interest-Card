# 服务端：非流式对话、图片生成、视频任务

## 适用范围

当任务涉及以下任一能力时读取本文件：

- 非流式文本对话
- 图片生成
- 视频生成
- 视频任务状态查询

## 默认接口约定

默认按环境区分网关域名，不要额外把基础域名声明成环境变量；环境判断按“`APP_ENV=DEV` 为开发态，`APP_ENV!=DEV` 为线上态”处理。如果项目已有二次封装路由，可在服务层做映射：

- `APP_ENV=DEV`：
  - `POST https://open.douyin.com/dy_open_api/ai_platform/llm_gen/generate/`
  - `POST https://open.douyin.com/dy_open_api/ai_platform/llm_gen/image_generate/`
  - `POST https://open.douyin.com/dy_open_api/ai_platform/llm_gen/video_generate/`
  - `POST https://open.douyin.com/dy_open_api/ai_platform/llm_gen/query_video_task/`
- `APP_ENV!=DEV`：
  - `POST http://open-douyin-com.openapi.dyc.ivolces.com/dy_open_api/ai_platform/llm_gen/generate/`
  - `POST http://open-douyin-com.openapi.dyc.ivolces.com/dy_open_api/ai_platform/llm_gen/image_generate/`
  - `POST http://open-douyin-com.openapi.dyc.ivolces.com/dy_open_api/ai_platform/llm_gen/video_generate/`
  - `POST http://open-douyin-com.openapi.dyc.ivolces.com/dy_open_api/ai_platform/llm_gen/query_video_task/`

## 优先实现方式

- 生成非流式 / 图片 / 视频运行时代码前，必须先检查目标项目是否可用 `@open-dy/ai_coding_sdk/ai_platform_llm`；未完成检查前，不要读取或套用 fallback 示例。
- 运行时非流式、图片生成、视频生成与任务查询优先使用 npm 包 `@open-dy/ai_coding_sdk/ai_platform_llm`。
- 推荐直接使用：
  - `AIPlatformLLMClient.generate()`
  - `AIPlatformLLMClient.generateImage()`
  - `AIPlatformLLMClient.generateVideo()`
  - `AIPlatformLLMClient.queryVideoTask()`
  - `AIPlatformLLMClient.waitVideoTask()`
  - 或同名便捷函数
- 只有项目明确无法引入该包、或 SDK 当前能力不能覆盖业务场景时，才补写底层 `fetch` client。
- 如果进入 fallback，生成到业务目录的文件名、类名、函数名都必须显式带 `fallback` 语义；后续若依赖升级到可用 SDK，必须优先回切到 SDK 实现。

## 能力拆分

### 1. 非流式对话

- 当前请求体按 IDL / 网关字段名直接透传，使用 **PascalCase**：
  - `Messages`
  - `ModelTenant`
  - `ModelKey`
  - `Params`
  - `Tools`
  - `Extra`
  - `Source`
- `Params` 里的常见字段：
  - `Temperature`
  - `TopP`
  - `MaxTokens`
  - `FrequencyPenalty`
  - `PresencePenalty`
  - `ThinkingType`
  - `ReasoningEffort`
- `Messages[]` 使用 SDK 的 `GenerateMessage`：`{ Role: "user", Content: "..." }`；不要把流式 `Message` 的 `role/content` 用作非流式请求。
- 输出保留 `data.Message`、`data.Usage`、`data.FinishReason`，文本消费按以下契约执行。
- 适用于一次性回答、后端批处理、结构化 JSON 输出等场景

#### 非流式文本提取与验收

当业务需要非流式文本或 JSON：

1. 读取目标 SDK 的 `GenerateRequest`、`GenerateResponseData`、`GenerateMessage` 类型，并读取 `${SKILL_DIR}/examples/server/generate-text.sdk.example.ts`。与主示例一起复制到业务服务端，保留 SDK 类型，不用 `any`、`unknown` 强转或自造响应类型绕过编译错误。
2. 先判断 OpenAPI 外层 `err_no`。仅当 `err_no === 0`，才从 `data.Message.Content` 提取正文；`Message` 是对象，不是字符串。`Content` 无非空文本时，按顺序串联 `data.Message.Parts[].Text`，保留片段内空白。不要拼接两条路径，不把 `Reasoning`、工具调用参数或图片 URL 当正文。
3. SDK 调用用下方 `callGenerateText()`，或主示例的 `AIPlatformService.generateText()`；原 `AIPlatformService.generate()` 仍返回完整 `data`，用于工具调用等不强制要求文本的场景。`generateText` 是业务示例入口，不是 SDK 新接口。
4. 用确定响应校验：非空 `Content`、仅有 `Parts[].Text`、成功但无正文、非零 `err_no`、请求异常。然后验证一次实际业务接口返回的文本/JSON 及其业务字段；JSON 无效、字段缺失应单独报业务校验失败。验证失败时保留错误类别、`errNo`、`logId` 和 `finishReason`，不得用通用文案或空数组冒充真实生成成功。

```ts
import { generate, type GenerateRequest, type AIPlatformCallOptions } from "@open-dy/ai_coding_sdk/ai_platform_llm";
import { callGenerateText } from "./generate-text.sdk.example";

async function generateAnswer(req: GenerateRequest, options?: AIPlatformCallOptions) {
  const result = await callGenerateText(() => generate(req, options));
  // JSON 业务在此解析 result.text 并校验业务字段；按需要保留 Usage/FinishReason。
  return { text: result.text, usage: result.data.Usage, finishReason: result.data.FinishReason };
}
```

非流式合法字段以当前 SDK/网关契约为准。不把流式 `content/parts` 当作非流式旧版兼容字段，也不猜 `Choices` 或把整个 `Message` 转字符串。若真实回包与声明不符，保存脱敏结构和 LogID，核对版本及实际协议后再写适配。主示例末尾的小写 helper 只消费流式事件。

| 可观察结果 | 示例错误类别 | 处理与继续条件 |
| --- | --- | --- |
| `err_no !== 0` | `gateway_error` | 保留原码、消息、LogID，按该码的实际定义排查；不能把 `28001007` 等参数错误直接认作鉴权问题 |
| `err_no === 0`，两条正文路径均无非空文本 | `no_text` | 核对 Message 结构、FinishReason、工具调用与模型输出；仅表示无可用正文，不证明模型未生成，也不触发换 token |
| 异常携带明确 HTTP `401/403` | `auth_error` | 检查已有鉴权透传链路，恢复后重新验收业务接口 |
| 明确 `TimeoutError` / `ETIMEDOUT` / HTTP `408/504` | `timeout` | 保留原异常，按超时失败处理，不当成成功空内容 |
| 只有 `AbortError` | `aborted` | 保留中断语义；确认是调用超时前不得假定为 timeout |
| SDK 只抛普通 Error、网络失败或无法识别的异常 | `request_error` | 保留 `cause`，依据实际 SDK 版本与日志补证，不根据错误文案猜协议 |

错误 helper 不重试、不切换 token，不将原始响应或凭证记录到日志。调用失败、无正文和 JSON 业务校验失败必须分别可观察。

### 2. 图片生成

- 当前请求体按 IDL / 网关字段名直接透传，使用 **PascalCase**：
  - `Prompt`
  - `ModelTenant`
  - `ModelKey`
  - `Source`
  - `ReferenceImages`
  - `Size`：示例值 `1K` / `2K` / `4K` / `1024*1024`
  - `Ratio`：示例值 `1:1` / `16:9` / `1024*1024`
  - `ImageNum`：示例值 `1`
  - `Watermark`：示例值 `false`
  - `FastMode`：示例值 `true`
  - `KeepRatio`：示例值 `false`
- 返回体外层通常仍是 OpenAPI 壳：`err_no + err_msg + log_id + data`
- 图片地址在内层 `data.ImageUrls`，类型通常为 `string[]`。解析时应读取 OpenAPI 响应的 `response.data.ImageUrls`，不要按 `imageUrls`、`image_urls`、`url` 或外层 `ImageUrls` 解析。
- 注意区分“HTTP 传输层响应”和“OpenAPI 业务响应”：如果网络库返回的是 `{status, statusText, body: string}`，必须先对 `body` 做 `JSON.parse()`，得到 OpenAPI 业务响应后再读取 `openapi.data.ImageUrls`。不要直接从传输层对象读取 `response.data.ImageUrls`，也不要从字符串 `body` 上读取 `body.data.ImageUrls`。
- 如果需要做 prompt 长度、图片数量、参考图数量等校验，先读取 `${SKILL_DIR}/references/server/model-constraints.md`，按 `ModelKey` 选择策略；不要把某个模型的限制写成所有图片模型通用规则。
- Seedream 参考图包含相册裸 Base64 时，读取并复制 `model-constraints.md` 的规范化 helper，再将每项转换后的结果传给 SDK 示例的 `generateImage` / `generateImageOnce`；已有 URL 和 Data URI 不重复加头，纯文本请求不传参考图。

### 图片 URL 解析强约束

- `response.data.ImageUrls` 是图片结果的唯一事实源，类型应按 `string[]` 处理。
- 每一项 URL 除首尾空白外必须原样保留，禁止进行 Markdown、HTML、富文本、自动链接、括号文本等格式推断或截断。
- 推荐解析方式：判断 `ImageUrls` 是否为数组 -> 过滤 string -> `trim()` -> 用 `new URL()` 校验 `http:` / `https:` -> 原样返回。
- 不处理 `imageUrls`、`image_urls` 或外层 `ImageUrls`；不对 URL 做正则截断。
- 如果 `err_no === 0` 但 `ImageUrls` 为空或不存在，应返回结构化错误并保留 `raw`，例如 `{success:false,imageUrls:[],error:"图片生成成功但未返回 ImageUrls",raw:response}`。

### 3. 视频生成

- 提交任务请求体按 **PascalCase** 透传：
  - `Prompt`
  - `ModelTenant`
  - `ModelKey`
  - `Source`
  - `ReferenceImages`
  - `Resolution`：可选字段；示例值 `"1080P"` / `"720P"`
  - `Ratio`：示例值 `16:9` / `9:16` / `1:1`
  - `Duration`：示例值 `5`
  - `FPS`：示例值 `24`
  - `Watermark`：示例值 `false`
  - `Style`：示例值 `realistic` / `anime` / `cinematic`
- 第一步：提交任务，返回体外层仍是 OpenAPI 壳：`err_no + err_msg + log_id + data`；任务 ID 在内层 `data.TaskId`
- 第二步：使用提交任务时的 `ModelTenant`、`ModelKey` 和返回的 `TaskId` 查询状态
- `QueryVideoTask` 的状态至少按以下分支处理：
  - `pending`
  - `running`
  - `succeeded`
  - `failed`
  - `cancelled`
- 如果需要做 prompt、分辨率、时长、帧数、图生视频 role 等校验，先读取 `${SKILL_DIR}/references/server/model-constraints.md`，按 `ModelKey` 选择策略；不要把某个视频模型的限制写成所有视频模型通用规则。

### 4. 视频任务查询

- 视频任务查询默认沿用对应视频生成任务的 `ModelKey` / `ModelTenant`；不要自行猜测。
- 查询请求体按 **PascalCase** 透传：
  - `ModelTenant`
  - `ModelKey`
  - `TaskId`
- 请求结构示例：`{"ModelTenant":"all","ModelKey":"6fju6CV6ce","TaskId":"CmNVWq4i4z"}`
- 返回体外层通常仍是 OpenAPI 壳；轮询时优先读取 `data.Status`
- 查询结果常见字段：
  - `data.Status`
  - `data.VideoUrls`
  - `data.LastFrameUrl`
  - `data.ErrorMessage`

## 命名约束

- **不要**把 `stream_generate` 的 snake_case 请求字段（如 `model_tenant`、`model_key`）套到这四个非流式接口上。
- 当前 skill 中：
  - `stream_generate`：snake_case
  - `generate / image_generate / video_generate / query_video_task`：PascalCase

## 服务端实现原则

1. 不同能力要拆成不同 service 方法，不要堆在一个大函数里。
2. `GenerateVideo` 不要同步等待最终视频结果；保持“提交任务”和“查询结果”分离。
3. `QueryVideoTask` 最好支持调用方自定义轮询上限、轮询间隔和超时。
4. 图片、视频等重资源接口要显式限制：
   - prompt 最大长度
   - 参考图数量
   - 视频轮询最大时长
   - 模型特有参数边界，按 `${SKILL_DIR}/references/server/model-constraints.md` 的 `ModelKey` 策略执行
   - `ModelKey` / `model_key` 只能来自显式模型配置，如单模型字段或 `ModalInfoList[].model_key`；不要把 `<tool id="...">`、tool id、模型展示名当成运行时模型标识
5. 所有下游错误统一归一成项目内部错误对象，再给 controller / route 层输出。
6. token 注入方式按环境区分：
   - 开发态（`APP_ENV=DEV`）直调 OpenAPI 时，优先从 `x-dy-delegatetoken` 读取，并透传到请求头 `access-token`
   - 线上态（`APP_ENV!=DEV`）调用时，优先复用平台/运行时已有的鉴权注入链路，不要在业务代码里重复写死 token
7. 图片生成服务端下游请求超时默认设置为 `120_000ms`。如果直接使用 SDK，优先通过 `AIPlatformLLMClient` 的 `imageTimeoutMs` 或同类调用参数覆盖；如果项目统一 HTTP client 的默认超时更短，也必须在 `generateImage()` 调用处显式覆盖。
8. 不要把 `check_model_permission` 实现到最终非流式、图片生成、视频生成或视频任务查询的服务端代码里。该接口只用于 agent 在生成代码前做前置判断，不属于运行时调用链路。需要预检查时，由 agent 执行固定脚本 `${SKILL_DIR}/scripts/check-model-permission.sh`，按参数传入 `--micro-appid`、`--model-tenant`、`--model-key`；如当前上下文需要额外鉴权头，再补 `--header 'Header-Name: value'`，不要让 agent 自己拼 `POST` 请求。

## 推荐 service API

```ts
generate(req): Promise<GenerateResponse>
generateImage(req): Promise<GenerateImageResponse>
generateVideo(req): Promise<GenerateVideoResponse>
queryVideoTask(req): Promise<QueryVideoTaskResponse>
waitVideoTask(req, options): Promise<QueryVideoTaskResponse>
```

`waitVideoTask()` 只是服务端内部便利函数，不应替代显式的查询接口。

## 轮询建议

- 初始间隔 `1s`
- 常规间隔 `2s ~ 3s`
- 总超时按业务场景控制，例如 `60s ~ 300s`
- 任务失败时，把 `errorMessage` 保留到业务错误对象中

## 前后端边界

- 前端只拿任务 ID 和任务状态，不直接访问模型网关
- 前端无论 DEV 还是 PROD 都调用本业务服务接口，例如 `/api/ai-platform/image-generate`、`/api/ai-platform/video-generate`、`/api/ai-platform/query-video-task`；AI 平台域名映射和鉴权注入只在服务端处理
- 图片生成服务端下游请求超时默认设置为 `120_000ms`；小程序前端若使用 `Cloud.callContainer` 或其封装网络层，单次容器调用超时不得超过 `60_000ms`
- 图片和视频 URL 由服务端返回后，前端负责展示与交互
- 视频生成前端不要用一个长请求等待最终视频结果；应提交任务后查询状态。若任务状态查询频繁，优先在服务端封装轮询或缓存，不要把高频轮询直接压到前端页面组件里

## 实现参考

需要 TypeScript 示例时，默认读取：

- `${SKILL_DIR}/examples/server/ai-platform-service.sdk.example.ts`

只有在完成 SDK 可用性检查且确认 SDK 不可用时，才允许读取：

- `${SKILL_DIR}/examples/server/ai-platform-service.http-fallback.example.ts`

重点看其中：

- 如何从 npm 包导入 `AIPlatformLLMClient`
- `generate()`
- `generateImage()`
- `generateVideo()`
- `queryVideoTask()`
- `waitVideoTask()`
