# 抖音音乐垂搜（searchMusic）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `searchMusic` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`searchMusic`
- 能力分类：搜索
- 接口授权类型：无需用户授权
- 服务域：开放域
- 能力 key：`dy.open.aweme.music.search`
- scope：`aweme.music.search`
- 凭证类型：`application_token`
- 卡片支持：支持
- 底层接口：`GET /dy_open_api/v1/search/music/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.aweme.music.search","interface_path":"/dy_open_api/v1/search/music/","capacity_name":"抖音音乐垂搜"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 在卡片数据服务中调用本接口，由 `/api/dy_card/data` 组装 CardDataModel；前端按 `stateData → userInitialData → network` 消费结果。
- 按接口入参要求从可信请求上下文读取 `x-tt-openid`，调用失败时保留明确错误状态。
- 云调用环境使用平台调用链；DEV 环境按接口要求通过 `CallOptions.delegateToken` 传入有效调用凭证。

## 调用签名

```ts
searchMusic(params: SearchMusicParams, options?: CallOptions): Promise<OpenAPIResponse<SearchMusicResponse>>
```

## 入参

`keyword: string`, `cursor?: string`, `count?: number`

## 返回值

`data.{ result[]: { mid: string, cover: string[], author: string, duration: number, title: string, tag: string, doyin_share_url: string }, cursor: number, has_more: bool }`；播放资源字段见下方「音乐搜索返回说明」

## 能力使用规则

### 音乐搜索返回说明

- `searchMusic({ keyword, cursor?, count? }, options?)` 返回外层 `{ err_no, err_msg, data }`；歌曲列表取 `response.data.result`，分页取同层的 `cursor` / `has_more`。`mid` 为音乐 ID，`title` 为标题，`author` 为作者，`cover` 为封面 URL 数组，`duration` 单位为秒。
- 搜索成功不保证每首歌曲都有播放资源。响应可能含 `play_url` 数组且为空；不能把类型声明中的 `play_addr: string` 当作运行时必有字段。非空 `play_url` 的元素结构须确认后解析，不猜测 `play_url[0].url`，也不自行拼接播放地址。
- 有有效 ID、标题的歌曲仍属于搜索结果；缺少可用播放地址时保留歌曲展示，标明暂不可播放并禁用播放控件。只有用户明确要求仅展示可播放歌曲时才按播放资源筛选；不能把不可播放等同于未搜索到歌曲。

结果处理示例：保留缺少播放资源的歌曲，仅禁用其播放入口。

```ts
const response = await searchMusic(params, options)
const songs = (response.data.result ?? [])
  .filter((item) => item.mid && item.title)
  .map((item) => {
    const playUrl =
      typeof item.play_addr === 'string' && /^https?:\/\//.test(item.play_addr)
        ? item.play_addr
        : ''
    return { ...item, playUrl, canPlay: Boolean(playUrl) }
  })

console.log('searchMusic songs', songs)
```

非空 `play_url` 的元素结构未确认时，不将其拼装为播放地址；已确认结构后再补充资源解析。

## 服务端调用示例

```ts
import {
  searchMusic,
  type SearchMusicParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callSearchMusic(
  params: SearchMusicParams,
  options?: CallOptions,
) {
  // 开发环境可通过 options.delegateToken 传入应用侧调用凭证。
  try {
    const result = await searchMusic(
      params,
      options,
    );
    console.log('searchMusic success', result);
    return result;
  } catch (error) {
    console.error('searchMusic fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
