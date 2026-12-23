# 创中兴趣卡落地页搜索视频并打开播放页

- Flow ID：`microapp-search-video-navigation`
- 场景：`microapp`
- 产品：创中兴趣卡落地页
- 能力：`searchVideo`、`button-navigateToVideoView`

按本 Flow 的 `capability_ids` 逐项检索，并读取 `searchVideo`、`button-navigateToVideoView` 检索结果返回的绝对 `detail`；不要按环境或能力名拼接文件路径。

## 调用顺序

1. 服务端调用 `searchVideo`，只把所需字段返回落地页。
2. 每条结果优先读取 `item_id`；为空时从同条 `link` 的 `/video/{id}` 解析，仍为空则跳过。展示封面时使用同条结果的 `cover`，禁止编造 ID 或封面。
3. 落地页使用 `Button openType="navigateToVideoView"`，传入 `dataVideoId={itemId}` 和 `dataVideoType="share"`。
4. `onNavigateToVideoView` 同时处理成功与 `errMsg`、`errNo` 失败结果。

这是落地页 `button-navigateToVideoView` 能力；不要套用兴趣卡 OpenCard 的 `dataVideoType="raw"`。
