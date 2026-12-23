# 账号个人页数据（getAIUserDataInfo）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `getAIUserDataInfo` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getAIUserDataInfo`
- 能力分类：账号
- 接口授权类型：无需用户授权
- 服务域：封闭域
- 能力 key：`dy.open.aweme.dy.ai.user_data_info`
- scope：`aweme.dy.ai.user_data_info`
- 凭证类型：`delegate_token`
- 卡片支持：支持
- 底层接口：`POST /dy_open_api/ai/user_data_info/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.aweme.dy.ai.user_data_info","interface_path":"/dy_open_api/ai/user_data_info/","capacity_name":"账号个人页数据"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 在 `closed-domain-server/` 中调用本能力，直接依赖它的业务接口也由封闭域服务承接。
- 从入口请求的 `x-dy-delegatetoken` 读取委托令牌，通过 `CallOptions.delegateToken` 传入 SDK。
- 在卡片数据服务中调用本接口，由 `/api/dy_card/data` 组装 CardDataModel；前端按 `stateData → userInitialData → network` 消费结果。
- 按接口入参要求从可信请求上下文读取 `x-tt-openid`，调用失败时保留明确错误状态。

## 调用签名

```ts
getAIUserDataInfo(params: AIUserDataInfoParams, options?: CallOptions): Promise<OpenAPIResponse<AIUserDataInfoResponse>>
```

## 入参

`open_user_id: string`

## 返回值

`data.{ aweme_count: number, follower_count: number, following_count: number, favoriting_count: number, total_favorited: number, friend_count: number, user_base: { total_play: number, total_like: number, total_comment: number, total_share: number } }`

## 服务端调用示例

```ts
import {
  getAIUserDataInfo,
  type AIUserDataInfoParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callGetAIUserDataInfo(input: {
  params: AIUserDataInfoParams;
  delegateToken: string;
  options?: Omit<CallOptions, 'accessToken' | 'delegateToken'>;
}) {
  const { params, delegateToken, options = {} } = input;
  try {
    const result = await getAIUserDataInfo(
      params,
      { ...options, delegateToken },
    );
    console.log('getAIUserDataInfo success', result);
    return result;
  } catch (error) {
    console.error('getAIUserDataInfo fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
