# 获取收藏音乐列表（getMusicCollectionList）

本页保留接口信息，用于说明卡片调用限制。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getMusicCollectionList`
- 能力分类：互动数据
- 接口授权类型：需要用户授权
- 服务域：开放域
- 能力 key：`dy.open.music.collection.list`
- scope：`music.collection.list`
- 卡片支持：不支持
- 底层接口：`GET /music/collection/list/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用限制

OpenCard 不支持用户授权；该接口需要用户授权获取 token，卡片不可使用。

`music.collection.list` 不属于封闭域已支持的免授权能力。保留接口记录用于识别限制，不生成能力申报、授权、凭证换取或调用代码。

## 入参

`open_id: string`, `cursor?: number`, `count?: number`, `music_scene?: string`, `use_microsecond?: boolean`

## 返回值

`list[]: { music_id, title, author, duration, cover }`, `cursor?: number`, `has_more?: bool`
