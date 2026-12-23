# 获取收藏音乐列表（getMusicCollectionList）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `getMusicCollectionList` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getMusicCollectionList`
- 能力分类：互动数据
- 授权类型：需要用户授权
- 服务域：开放域
- 能力 key：`dy.open.music.collection.list`
- scope：`music.collection.list`
- 凭证类型：`user_access_token`
- 授权入口：`tt.showDouyinOpenAuth`
- 小程序授权：支持
- 授权场景：`vibecoding`
- 底层接口：`GET /music/collection/list/`
- 支持清单：[OpenAPI 使用规范](../../../common/openapi/external/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.music.collection.list","interface_path":"/music/collection/list/","capacity_name":"获取收藏音乐列表"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 前端调用 `tt.showDouyinOpenAuth`，`scopeList` 只传 `music.collection.list`。
- 该 scope 所属授权场景为 `vibecoding`；只与同场景 scope 合并，且一次最多 3 个。
- 服务端使用 `@open-dy/ai_coding_sdk/auth` 换取并保存用户 `access_token`。
- 调用本接口时通过 `CallOptions.accessToken` 传入有效的用户 `access_token`。
- 完整流程：[用户授权与 Token 管理](../../../common/openapi/external/guide.md#用户授权与-token-管理)

## 调用签名

```ts
getMusicCollectionList(params: MusicCollectionListParams, options?: CallOptions): Promise<OpenAPIResponse<MusicCollectionListResponse>>
```

## 入参

`open_id: string`, `cursor?: number`, `count?: number`, `music_scene?: string`, `use_microsecond?: boolean`

## 返回值

`list[]: { music_id, title, author, duration, cover }`, `cursor?: number`, `has_more?: bool`

## 服务端调用示例

```ts
import {
  getMusicCollectionList,
  type MusicCollectionListParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callGetMusicCollectionList(input: {
  params: MusicCollectionListParams;
  accessToken: string;
  options?: Omit<CallOptions, 'accessToken' | 'delegateToken'>;
}) {
  const { params, accessToken, options = {} } = input;
  try {
    const result = await getMusicCollectionList(
      params,
      { ...options, accessToken },
    );
    console.log('getMusicCollectionList success', result);
    return result;
  } catch (error) {
    console.error('getMusicCollectionList fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
