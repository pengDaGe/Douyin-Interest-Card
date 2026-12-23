# 抖音视频搜索（大模型场景）（searchVideo）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `searchVideo` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`searchVideo`
- 能力分类：搜索
- 接口授权类型：无需用户授权
- 服务域：开放域
- 能力 key：`dy.open.aweme.dy.video_search`
- scope：`aweme.dy.video_search`
- 凭证类型：`application_token`
- 卡片支持：支持
- 底层接口：`GET /dy_open_api/v1/search/video/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.aweme.dy.video_search","interface_path":"/dy_open_api/v1/search/video/","capacity_name":"抖音视频搜索（大模型场景）"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 在卡片数据服务中调用本接口，由 `/api/dy_card/data` 组装 CardDataModel；前端按 `stateData → userInitialData → network` 消费结果。
- 按接口入参要求从可信请求上下文读取 `x-tt-openid`，调用失败时保留明确错误状态。
- 云调用环境使用平台调用链；DEV 环境按接口要求通过 `CallOptions.delegateToken` 传入有效调用凭证。

## 调用签名

```ts
searchVideo(params: VideoSearchParams, options?: CallOptions): Promise<OpenAPIResponse<VideoSearchResponse>>
```

## 入参

`device_id: number`, `keyword: string`, `count: number`, `cursor?: number`, `open_id?: string`, `publish_time?: number`, `search_id?: string`, `sort_type?: number`

## 返回值

`data.{ video_list[]: { item_id: string, title: string, cover: string, create_time: number, avatar: string, nickname: string, statistics: { digg_count: number }, link: string }, has_more: bool, cursor: number, search_id: string }`

## 能力使用规则

- 列表从 `response.data.video_list` 读取。
- `item_id` 为空时，从同条数据的 `link` 中解析视频 ID：`String(link).match(/\/video\/(\d+)/)?.[1] ?? ''`。`link` 可能带 query；解析不到视频 ID 时跳过该条。
- 封面使用接口返回的 `cover`。
- 前端跳转使用 `Button openType="navigateToVideoView"`，`dataVideoType` 使用 `'raw'`。

结果处理示例：

```ts
const response = await searchVideo(params, options)

const videos = (response.data.video_list ?? []).flatMap((item) => {
  const itemId =
    item.item_id ||
    String(item.link).match(/\/video\/(\d+)/)?.[1] ||
    ''

  if (!itemId) {
    return []
  }

  return [{ ...item, item_id: itemId, cover: item.cover }]
})

console.log('searchVideo videos', videos)
```

## 服务端调用示例

```ts
import {
  searchVideo,
  type VideoSearchParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callSearchVideo(
  params: VideoSearchParams,
  options?: CallOptions,
) {
  // 开发环境可通过 options.delegateToken 传入应用侧调用凭证。
  try {
    const result = await searchVideo(
      params,
      options,
    );
    console.log('searchVideo success', result);
    return result;
  } catch (error) {
    console.error('searchVideo fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
