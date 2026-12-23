# 通过 roomID 列表获取直播间相关信息（queryRoomData）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `queryRoomData` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`queryRoomData`
- 能力分类：直播
- 授权类型：需要用户授权
- 服务域：开放域
- 能力 key：`dy.open.live_room_data`
- scope：`live.room.base.realtime`
- 凭证类型：`user_access_token`
- 授权入口：`tt.showDouyinOpenAuth`
- 小程序授权：支持
- 授权场景：`vibecoding`
- 底层接口：`POST /api/douyin/v2/room/room_data_query/`
- 支持清单：[OpenAPI 使用规范](../../../common/openapi/external/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.live_room_data","interface_path":"/api/douyin/v2/room/room_data_query/","capacity_name":"通过 roomID 列表获取直播间相关信息"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 前端调用 `tt.showDouyinOpenAuth`，`scopeList` 只传 `live.room.base.realtime`。
- 该 scope 所属授权场景为 `vibecoding`；只与同场景 scope 合并，且一次最多 3 个。
- 服务端使用 `@open-dy/ai_coding_sdk/auth` 换取并保存用户 `access_token`。
- 调用本接口时通过 `CallOptions.accessToken` 传入有效的用户 `access_token`。
- 完整流程：[用户授权与 Token 管理](../../../common/openapi/external/guide.md#用户授权与-token-管理)

## 调用签名

```ts
queryRoomData(params: RoomDataQueryParams, body: RoomDataQueryRequest, options?: CallOptions): Promise<OpenAPIResponse<RoomDataQueryResponse>>
```

## 入参

query: `open_id: string`; body: `room_ids: string[]`, `live_id?: number`, `webcast_app_id?: number`

## 返回值

`room_list?: Array<Record<string, unknown>>`

## 能力使用规则

- 请求体字段较多。生成代码时复用 SDK 参数类型，并按官网文档透传完整字段。

## 服务端调用示例

```ts
import {
  queryRoomData,
  type RoomDataQueryParams,
  type RoomDataQueryRequest,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callQueryRoomData(input: {
  params: RoomDataQueryParams;
  body: RoomDataQueryRequest;
  accessToken: string;
  options?: Omit<CallOptions, 'accessToken' | 'delegateToken'>;
}) {
  const { params, body, accessToken, options = {} } = input;
  try {
    const result = await queryRoomData(
      params,
      body,
      { ...options, accessToken },
    );
    console.log('queryRoomData success', result);
    return result;
  } catch (error) {
    console.error('queryRoomData fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
