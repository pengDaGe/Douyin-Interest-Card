# 抖音榜单（getHotList）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `getHotList` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getHotList`
- 能力分类：评论 / 热点
- 授权类型：无需用户授权
- 服务域：开放域
- 能力 key：`dy.open.aweme.dy.hot_list`
- scope：`aweme.dy.hot_list`
- 凭证类型：`application_token`
- 底层接口：`POST /dy_open_api/hot_list/`
- 支持清单：[OpenAPI 使用规范](../../../common/openapi/external/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.aweme.dy.hot_list","interface_path":"/dy_open_api/hot_list/","capacity_name":"抖音榜单"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 确认应用已开通该能力 key 和 scope。
- 开发环境通过 `CallOptions.delegateToken` 传入有效的应用侧调用凭证；云调用环境使用平台注入链路。

## 调用签名

```ts
getHotList(params: HotListParams, options?: CallOptions): Promise<OpenAPIResponse<HotListResponse>>
```

## 入参

`cursor?: number`, `count?: number`, `type?: number`（1=热榜/2=挑战榜/3=娱乐榜/4=种草榜）

## 返回值

`data.{ BoardList[]: { HotspotId: number, HotCore: string, Sentence: string } }`

## 服务端调用示例

```ts
import {
  getHotList,
  type HotListParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callGetHotList(
  params: HotListParams,
  options?: CallOptions,
) {
  // 开发环境可通过 options.delegateToken 传入应用侧调用凭证。
  try {
    const result = await getHotList(
      params,
      options,
    );
    console.log('getHotList success', result);
    return result;
  } catch (error) {
    console.error('getHotList fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
