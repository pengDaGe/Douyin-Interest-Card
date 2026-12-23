# 图片检测（censorImage）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `censorImage` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`censorImage`
- 能力分类：基础能力 / 内容安全
- 接口授权类型：无需用户授权
- 服务域：开放域
- 能力 key：`ma.openapi.pictureDetectV2`
- scope：`apps.cencor.image`
- 凭证类型：`application_token`
- 卡片支持：支持
- 底层接口：`POST /api/apps/v1/censor/image/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"ma.openapi.pictureDetectV2","interface_path":"/api/apps/v1/censor/image/","capacity_name":"图片检测"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 在卡片数据服务中调用本接口，由 `/api/dy_card/data` 组装 CardDataModel；前端按 `stateData → userInitialData → network` 消费结果。
- 按接口入参要求从可信请求上下文读取 `x-tt-openid`，调用失败时保留明确错误状态。
- 云调用环境使用平台调用链；DEV 环境按接口要求通过 `CallOptions.delegateToken` 传入有效调用凭证。

## 调用签名

```ts
censorImage(params: ImageCensorParams, options?: CallOptions): Promise<OpenAPIResponse<ImageCensorResponse>>
```

## 入参

`app_id: string`，`image?: string`（可下载的完整 HTTPS URL，非对象 key）与 `image_data?: string` 二选一；见下文“图片审核参数与失败处理”

## 返回值

`predicts?: { model_name?: string, hit?: boolean }[]`, `log_id?: string`

## 能力使用规则

- 接收用户图片，并准备保存、发布、展示、发送给大模型、写入存储或继续业务流程时，先调用本能力检测。明确命中违规结果时终止后续流程并提示内容不合规；审核失败或未完成时阻断后续流程，返回审核未完成及重试提示。

### 内容审核的鉴权上下文

- 所有环境均从 Controller → Service → 审核 helper 透传本次请求适用的 `CallOptions`，调用 `censorText(params, options)` / `censorImage(params, options)`；不能只给后续业务传 options。凭证类型按前文规则选择，Header 与云代理差异交由 SDK 处理，不按 DEV 条件省略 options，也不在云环境强制要求 `delegateToken` 非空。
- 联调覆盖“输入 → 审核 → 后续业务”，审核失败或未完成时阻断后续流程；不能仅以 HTTP 200 或后续业务成功判定审核通过。请求鉴权上下文不跨用户共享，凭证不输出到日志。

### 图片审核参数与失败处理

- `censorImage()` 的 `image` 必须是审核服务可下载的完整 `https://` 图片 URL；禁止传 TOS 对象 key（如 `image-cloud/example.jpg`）、相对路径、本地临时路径或 `blob:` URL。`image` 与 `image_data` 二选一；使用 `image_data` 时先核对当前 SDK / 接口的编码与大小要求，不把对象 key 当图片数据。
- 区分存储字段 `tosPath` 与审核字段 `imageUrl`：入库保留上传返回的对象路径；审核使用上传接口返回的可访问 URL，或通过项目实际支持的存储接口获取有效访问 URL。禁止猜测、硬编码或自行拼接存储域名；浏览器登录态下可预览不代表审核服务可下载，需确认访问权限与有效期。无法取得可访问 URL 或合法图片数据时，明确报告审核未完成，不跳过审核。
- 调用前校验 URL 协议和主机；调用后按当前 SDK 契约检查异常及业务错误码（如 `err_no` / `err_msg`），不能仅凭 HTTP 200、无异常或空 `predicts` 判断通过。仅在审核调用成功且检测结果明确通过后继续业务流程。
- 图片下载失败、URL 无效、签名过期或审核服务异常属于“审核未完成”，应阻断后续业务并向前端返回可定位的错误信息与重试提示；不得误报为“内容违规”或“审核通过”。仅明确命中违规结果时提示内容不合规；不向前端或日志暴露 token、签名等凭据。

## 服务端调用示例

```ts
import {
  censorImage,
  type ImageCensorParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callCensorImage(
  params: ImageCensorParams,
  options?: CallOptions,
) {
  // 开发环境可通过 options.delegateToken 传入应用侧调用凭证。
  try {
    const result = await censorImage(
      params,
      options,
    );
    console.log('censorImage success', result);
    return result;
  } catch (error) {
    console.error('censorImage fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
