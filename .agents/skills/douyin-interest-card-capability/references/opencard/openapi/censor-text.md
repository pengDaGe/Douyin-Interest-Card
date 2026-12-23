# 文字检测（censorText）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `censorText` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`censorText`
- 能力分类：基础能力 / 内容安全
- 接口授权类型：无需用户授权
- 服务域：开放域
- 能力 key：`dy.open.ma.openapi.textDetectV2`
- scope：`apps.censor.text`
- 凭证类型：`application_token`
- 卡片支持：支持
- 底层接口：`POST /api/apps/v1/censor/text/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.ma.openapi.textDetectV2","interface_path":"/api/apps/v1/censor/text/","capacity_name":"文字检测"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 在卡片数据服务中调用本接口，由 `/api/dy_card/data` 组装 CardDataModel；前端按 `stateData → userInitialData → network` 消费结果。
- 按接口入参要求从可信请求上下文读取 `x-tt-openid`，调用失败时保留明确错误状态。
- 云调用环境使用平台调用链；DEV 环境按接口要求通过 `CallOptions.delegateToken` 传入有效调用凭证。

## 调用签名

```ts
censorText(params: TextCensorParams, options?: CallOptions): Promise<OpenAPIResponse<TextCensorResponse>>
```

## 入参

`app_id: string`, `content: string[]`

## 返回值

`data?: { code?: number, data_id?: string, msg?: string, task_id?: string, predicts?: { target?: string, prob?: number, hit?: boolean, model_name?: string }[] }[]`, `log_id?: string`

## 能力使用规则

- 接收用户文本，并准备保存、发布、展示、发送给大模型、写入存储或继续业务流程时，先调用本能力检测。明确命中违规结果时终止后续流程并提示内容不合规；审核失败或未完成时阻断后续流程，返回审核未完成及重试提示。

### 内容审核的鉴权上下文

- 所有环境均从 Controller → Service → 审核 helper 透传本次请求适用的 `CallOptions`，调用 `censorText(params, options)` / `censorImage(params, options)`；不能只给后续业务传 options。凭证类型按前文规则选择，Header 与云代理差异交由 SDK 处理，不按 DEV 条件省略 options，也不在云环境强制要求 `delegateToken` 非空。
- 联调覆盖“输入 → 审核 → 后续业务”，审核失败或未完成时阻断后续流程；不能仅以 HTTP 200 或后续业务成功判定审核通过。请求鉴权上下文不跨用户共享，凭证不输出到日志。

## 服务端调用示例

```ts
import {
  censorText,
  type TextCensorParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callCensorText(
  params: TextCensorParams,
  options?: CallOptions,
) {
  // 开发环境可通过 options.delegateToken 传入应用侧调用凭证。
  try {
    const result = await censorText(
      params,
      options,
    );
    console.log('censorText success', result);
    return result;
  } catch (error) {
    console.error('censorText fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
