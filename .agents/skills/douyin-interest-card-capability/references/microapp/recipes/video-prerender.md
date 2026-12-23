# 创中兴趣卡落地页视频预渲染流水线

- Flow ID：`microapp-video-prerender`
- 场景：`microapp`
- 产品：创中兴趣卡落地页
- 能力：`tt.prerenderVideo`、`video`

按本 Flow 的 `capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；不要按能力名拼接文件路径。

1. 在 Video 创建前调用 `tt.prerenderVideo({ src, size })`。
2. 预渲染成功后再创建使用同一 `src` 的 Video；更新已有 Video 的 `src` 不能复用结果。
3. 当前视频开始播放后，再预渲染下一条。

全局只保留一个预渲染结果；失败时正常创建 Video，并记录完整错误。
