# 获取直播间实时流量数据（getRoomRealTimeData）

本页保留接口信息，用于说明卡片调用限制。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getRoomRealTimeData`
- 能力分类：直播
- 接口授权类型：需要用户授权
- 服务域：开放域
- 能力 key：`dy.open.live_room_data`
- scope：`live.room.base.realtime`
- 卡片支持：不支持
- 底层接口：`POST /api/douyin/v1/data/room_real_time/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用限制

OpenCard 不支持用户授权；该接口需要用户授权获取 token，卡片不可使用。

`live.room.base.realtime` 不属于封闭域已支持的免授权能力。保留接口记录用于识别限制，不生成能力申报、授权、凭证换取或调用代码。

## 入参

query: `open_id: string`, `query_user_open_id: string`, `room_id: string`; body: `PromotionShortVideoOrderField?`, `DataGroupList?`, `TrendUnit?`, `ConvertDataUnit?`

## 返回值

`room_data?: Record<string, unknown>`
