# 获取视频互动数据（getVideoPack）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `getVideoPack` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getVideoPack`
- 能力分类：视频图文 / 内容输出
- 接口授权类型：无需用户授权
- 服务域：开放域
- 能力 key：`dy.open.aweme.video.pack`
- scope：`aweme.video.pack`
- 凭证类型：`application_token`
- 卡片支持：支持
- 底层接口：`GET /dy_open_api/v1/video/pack/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.aweme.video.pack","interface_path":"/dy_open_api/v1/video/pack/","capacity_name":"获取视频互动数据"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 在卡片数据服务中调用本接口，由 `/api/dy_card/data` 组装 CardDataModel；前端按 `stateData → userInitialData → network` 消费结果。
- 按接口入参要求从可信请求上下文读取 `x-tt-openid`，调用失败时保留明确错误状态。
- 云调用环境使用平台调用链；DEV 环境按接口要求通过 `CallOptions.delegateToken` 传入有效调用凭证。

## 调用签名

```ts
getVideoPack(params: VideoPackParams, options?: CallOptions): Promise<OpenAPIResponse<VideoPackResponse>>
```

## 入参

`item_ids: ReadonlyArray<string | number>`（大 ID 用十进制字符串）, `from_uid?: string`, `device_id?: string | number`

## 返回值

`resp.data.data[itemId]`：`title`、`cover_info`、`author_info`、`statistics.digg_count`；`resp.data.fail_item[itemId]` 为失败原因

## 能力使用规则

- 本能力的请求编码修复已包含在正式版 `@open-dy/ai_coding_sdk@1.0.27`。调用前在实际使用该能力的服务端目录安装并固定此版本：`pnpm add --save-exact @open-dy/ai_coding_sdk@1.0.27`；核对运行时加载版本，不能仅修改 package.json 后继续使用旧安装包。
- 搜索结果或链接解析得到的视频 ID 保留为十进制字符串，传入 `item_ids: [itemId]`。SDK 无损编码为接口要求的 JSON i64 数组；不要先执行 `Number(itemId)`，也不要手工把字符串数组序列化后作为 `item_ids` 传入。空数组、非法 int64 和不安全的 number 会在请求前抛错；`device_id` 同样遵守 int64 校验。
- 从 `response.data.data?.[itemId]` 读取目标视频；作者使用 `author_info`，封面使用 `cover_info.url_list`，头像使用 `author_info.avatar_info.url_list`，点赞数使用 `statistics.digg_count`。`list`、`author`、`anchor` 不属于本接口返回契约。
- 精确视频 ID 使用响应映射的字符串键或原始字符串 ID；视频元数据里的数值 `item_id` 仍受 JavaScript JSON number 精度限制，不能用它重建 ID。
- 目标视频缺失时检查 `response.data.fail_item?.[itemId]`，明确返回获取失败或该视频不可用。按业务需要检查必需字段，缺失时阻断依赖这些信息的展示或生成，不使用“抖音视频”“抖音作者”等占位内容继续大模型调用，也不把部分结果标为完整成功。
- 从 Controller → Service 透传本次请求适用的 `CallOptions`，让 SDK 处理环境域名与 Header；凭证不记录到日志。只有目标数据存在且必需字段完整时才能判定业务成功，HTTP 200 和 SDK 调用成功日志不替代该检查。

结果处理示例：以下展示将标题和作者昵称作为必需字段；业务需要封面、头像或点赞数时，再检查相应字段。

```ts
import { getVideoPack, type CallOptions } from '@open-dy/ai_coding_sdk/openapi'

export async function getPublicVideoInfo(itemId: string, options?: CallOptions) {
  const response = await getVideoPack(
    { item_ids: [itemId], device_id: Date.now() },
    options,
  )
  // SDK 会规范化十进制字符串；用字符串键定位目标视频，不读取数值 item_id。
  const videoId = BigInt(itemId).toString()
  const video = response.data.data?.[videoId]
  if (!video) {
    throw new Error(response.data.fail_item?.[videoId] ?? '未获取到该视频的公开信息')
  }

  const title = video.title?.trim() || video.desc?.trim()
  const authorName = video.author_info?.nickname?.trim()
  if (!title || !authorName) {
    throw new Error('视频公开信息不完整')
  }

  return {
    itemId: videoId,
    title,
    authorName,
    coverUrl: video.cover_info?.url_list?.[0],
    avatarUrl: video.author_info?.avatar_info?.url_list?.[0],
    likeCount: video.statistics?.digg_count,
  }
}
```

联调至少覆盖：字符串大 ID 查询成功、视频映射中的真实作者信息、目标视频未返回、必需字段缺失和 SDK 抛错。DEV 直连验证通过不能代替 PROD 云代理联调；前端还需验证真实结果展示与图片加载。

## 服务端调用示例

```ts
import {
  getVideoPack,
  type VideoPackParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callGetVideoPack(
  params: VideoPackParams,
  options?: CallOptions,
) {
  // 开发环境可通过 options.delegateToken 传入应用侧调用凭证。
  try {
    const result = await getVideoPack(
      params,
      options,
    );
    console.log('getVideoPack success', result);
    return result;
  } catch (error) {
    console.error('getVideoPack fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
