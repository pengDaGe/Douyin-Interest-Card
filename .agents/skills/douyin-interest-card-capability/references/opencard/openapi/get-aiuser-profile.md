# 账号公开资料（getAIUserProfile）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `getAIUserProfile` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getAIUserProfile`
- 能力分类：账号
- 接口授权类型：无需用户授权
- 服务域：封闭域
- 能力 key：`dy.open.aweme.dy.ai.user_profile`
- scope：`aweme.dy.ai.user_profile`
- 凭证类型：`delegate_token`
- 卡片支持：支持
- 底层接口：`POST /dy_open_api/ai/user_profile/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.aweme.dy.ai.user_profile","interface_path":"/dy_open_api/ai/user_profile/","capacity_name":"账号公开资料"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 在 `closed-domain-server/` 中调用本能力，直接依赖它的业务接口也由封闭域服务承接。
- 从入口请求的 `x-dy-delegatetoken` 读取委托令牌，通过 `CallOptions.delegateToken` 传入 SDK。
- 在卡片数据服务中调用本接口，由 `/api/dy_card/data` 组装 CardDataModel；前端按 `stateData → userInitialData → network` 消费结果。
- 按接口入参要求从可信请求上下文读取 `x-tt-openid`，调用失败时保留明确错误状态。

## 调用签名

```ts
getAIUserProfile(params: AIUserProfileParams, options?: CallOptions): Promise<OpenAPIResponse<AIUserProfileResponse>>
```

## 入参

`open_user_id: string`

## 返回值

`data.UserInfo: { gender: number, nickname: string, avatar_url: string, signature: string, birthday: string, city: string, school_name: string, background_images: string }`

## 能力使用规则

- `const response = await getAIUserProfile(params, options)` 得到 SDK 已规范化的 `{ err_no, err_msg, data: { UserInfo } }`。直接从 `response.data.UserInfo` 取资料，业务状态码在 `response.err_no`。`response.data` 的下一层是 `UserInfo`。
- 保留 SDK 推断的返回类型。性别读 `response.data.UserInfo.gender`，未知值不归为男性或女性。生日读 `response.data.UserInfo.birthday`，有效完整出生日期按生日是否已过计算周岁，不把账号注册天数当作年龄。
- 生日缺失、不完整或无效时，不能推测年龄或填入固定画像；明确展示资料不可用，并保留不依赖该字段的业务内容。不得因一次检索为空就要求用户改为手填年龄或性别。
- 账号资料及其派生年龄在封闭域服务中处理，遵守数据流限制；不得记录原始生日、身份或凭证。

## 服务端调用示例

```ts
import {
  getAIUserProfile,
  type AIUserProfileParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callGetAIUserProfile(input: {
  params: AIUserProfileParams;
  delegateToken: string;
  options?: Omit<CallOptions, 'accessToken' | 'delegateToken'>;
}) {
  const { params, delegateToken, options = {} } = input;
  try {
    const result = await getAIUserProfile(
      params,
      { ...options, delegateToken },
    );
    const profile = result.data.UserInfo;
    console.log('getAIUserProfile success', { errNo: result.err_no });
    return profile;
  } catch (error) {
    console.error('getAIUserProfile fail', error);
    throw error;
  }
}
```

## 验证

核对 `result.err_no` 和 `result.data.UserInfo`。仅记录业务状态码，不输出资料内容；SDK 调用失败时保留错误处理。
