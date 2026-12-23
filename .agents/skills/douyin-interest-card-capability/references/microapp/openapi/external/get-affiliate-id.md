# 获取用户关联信息（getAffiliateId）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `getAffiliateId` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getAffiliateId`
- 能力分类：账号
- 授权类型：无需用户授权
- 服务域：开放域
- 能力 key：`dy.open.account.data`
- scope：`open.account.data`
- 凭证类型：`application_token`
- 底层接口：`GET /api/apps/v1/auth/get_affiliate_id/`
- 支持清单：[OpenAPI 使用规范](../../../common/openapi/external/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.account.data","interface_path":"/api/apps/v1/auth/get_affiliate_id/","capacity_name":"获取用户关联信息"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 确认应用已开通该能力 key 和 scope。
- 开发环境通过 `CallOptions.delegateToken` 传入有效的应用侧调用凭证；云调用环境使用平台注入链路。

## 调用签名

```ts
getAffiliateId(params: GetRelatedIdRequest, options?: CallOptions): Promise<OpenAPIResponse<GetRelatedIdResponse>>
```

## 入参

`open_id?: string`, `union_id?: string`

## 返回值

`related_id_list: string[]`, `affiliate_id_list: string[]`

## 能力使用规则

- 应用未完成相关迁移时，接口可能返回失败。业务代码保留错误处理，并提供可恢复或降级路径。

## 服务端调用示例

```ts
import {
  getAffiliateId,
  type GetRelatedIdRequest,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callGetAffiliateId(
  params: GetRelatedIdRequest,
  options?: CallOptions,
) {
  // 开发环境可通过 options.delegateToken 传入应用侧调用凭证。
  try {
    const result = await getAffiliateId(
      params,
      options,
    );
    console.log('getAffiliateId success', result);
    return result;
  } catch (error) {
    console.error('getAffiliateId fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
