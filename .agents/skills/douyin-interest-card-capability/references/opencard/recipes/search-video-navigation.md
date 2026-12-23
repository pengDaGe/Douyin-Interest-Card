# 创中兴趣卡 OpenCard 搜索视频并打开播放页

- Flow ID：`opencard-search-video-navigation`
- 场景：`opencard`
- 产品：创中兴趣卡卡片
- 能力：`searchVideo`、`button`

按本 Flow 的 `capability_ids` 逐项检索，并读取 `searchVideo`、`button` 检索结果返回的绝对 `detail`；同时读取 `${SKILL_DIR}/references/opencard/runtime.md`。不要按能力名拼接文件路径。

1. 服务端调用 `searchVideo`，只把标题、封面、`item_id` 和 `link` 等展示字段写入 CardData。
2. 优先读取 `item_id`；为空时从同条 `link` 的 `/video/{id}` 解析，仍为空则跳过。
3. 兴趣卡使用 `Button openType="navigateToVideoView"`，传入 `dataVideoId={itemId}`、`dataVideoType="raw"`；需要时使用 `hideBorder`。
4. `onNavigateToVideoView` 读取 `event.detail.errMsg`、`errNo`，失败时记录完整信息并保留卡片内容。

不要改成 `Taro.navigateTo`，也不要套用落地页 `button-navigateToVideoView` 的 `dataVideoType="share"`。
