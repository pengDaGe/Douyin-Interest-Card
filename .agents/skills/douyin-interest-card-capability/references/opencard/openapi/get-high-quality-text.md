# 视频内容总结（getHighQualityText）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `getHighQualityText` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getHighQualityText`
- 能力分类：视频图文 / 内容输出
- 接口授权类型：无需用户授权
- 服务域：开放域
- 能力 key：`dy.open.aweme.dy.item.high_quality_text`
- scope：`aweme.dy.item.high_quality_text`
- 凭证类型：`application_token`
- 卡片支持：支持
- 底层接口：`POST /dy_open_api/item/get_high_quality_text/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.aweme.dy.item.high_quality_text","interface_path":"/dy_open_api/item/get_high_quality_text/","capacity_name":"视频内容总结"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 在卡片数据服务中调用本接口，由 `/api/dy_card/data` 组装 CardDataModel；前端按 `stateData → userInitialData → network` 消费结果。
- 按接口入参要求从可信请求上下文读取 `x-tt-openid`，调用失败时保留明确错误状态。
- DEV 通过 `CallOptions.accessToken` 传入应用 `client_token`；云调用环境使用平台调用链。

## 调用签名

```ts
getHighQualityText(params: HighQualityTextParams, options?: CallOptions): Promise<OpenAPIResponse<HighQualityTextResponse>>
```

## 入参

`item_id: string`

## 返回值

`data.{ item_id: string, high_quality_text: string }`

## 能力使用规则

- 传入真实视频 ID `item_id`，全程保留字符串。通过作品列表获取时，从 `video_list[]` 取 `item_id`。
- DEV 在服务端使用应用身份换取 `client_token`，通过 `CallOptions.accessToken` 调用；用户委托令牌仅用于用户作品列表等封闭域接口。
- 以 `err_no === 0` 且 `data.high_quality_text` 非空为成功。部分作品没有可用的视频理解结果，接口可能返回 `10007`；处理 SDK 异常并保留业务码和 LogID，跳过依赖总结的后续分析。

## 服务端调用示例

```ts
import {
  getHighQualityText,
  type HighQualityTextParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callGetHighQualityText(
  params: HighQualityTextParams,
  options?: CallOptions,
) {
  // DEV 使用 options.accessToken 传入应用 client_token。
  try {
    const result = await getHighQualityText(
      params,
      options,
    );
    console.log('getHighQualityText success', result);
    return result;
  } catch (error) {
    console.error('getHighQualityText fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
