# 获取直播间实时流量数据（getRoomRealTimeData）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `getRoomRealTimeData` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getRoomRealTimeData`
- 能力分类：直播
- 授权类型：需要用户授权
- 服务域：开放域
- 能力 key：`dy.open.live_room_data`
- scope：`live.room.base.realtime`
- 凭证类型：`user_access_token`
- 授权入口：`tt.showDouyinOpenAuth`
- 小程序授权：支持
- 授权场景：`vibecoding`
- 底层接口：`POST /api/douyin/v1/data/room_real_time/`
- 支持清单：[OpenAPI 使用规范](../../../common/openapi/external/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.live_room_data","interface_path":"/api/douyin/v1/data/room_real_time/","capacity_name":"获取直播间实时流量数据"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 前端调用 `tt.showDouyinOpenAuth`，`scopeList` 只传 `live.room.base.realtime`。
- 该 scope 所属授权场景为 `vibecoding`；只与同场景 scope 合并，且一次最多 3 个。
- 服务端使用 `@open-dy/ai_coding_sdk/auth` 换取并保存用户 `access_token`。
- 调用本接口时通过 `CallOptions.accessToken` 传入有效的用户 `access_token`。
- 完整流程：[用户授权与 Token 管理](../../../common/openapi/external/guide.md#用户授权与-token-管理)

## 调用签名

```ts
getRoomRealTimeData(params: RoomRealTimeQueryParams, body?: RoomRealTimeRequest, options?: CallOptions): Promise<OpenAPIResponse<RoomRealTimeResponse>>
```

## 入参

query: `open_id: string`, `query_user_open_id: string`, `room_id: string`; body: `PromotionShortVideoOrderField?`, `DataGroupList?`, `TrendUnit?`, `ConvertDataUnit?`

## 返回值

`room_data?: Record<string, unknown>`

## 能力使用规则

- 请求体字段较多。生成代码时复用 SDK 参数类型，并按官网文档透传完整字段。

## 服务端调用示例

```ts
import {
  getRoomRealTimeData,
  type RoomRealTimeQueryParams,
  type RoomRealTimeRequest,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callGetRoomRealTimeData(input: {
  params: RoomRealTimeQueryParams;
  body?: RoomRealTimeRequest;
  accessToken: string;
  options?: Omit<CallOptions, 'accessToken' | 'delegateToken'>;
}) {
  const { params, body, accessToken, options = {} } = input;
  try {
    const result = await getRoomRealTimeData(
      params,
      body,
      { ...options, accessToken },
    );
    console.log('getRoomRealTimeData success', result);
    return result;
  } catch (error) {
    console.error('getRoomRealTimeData fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
