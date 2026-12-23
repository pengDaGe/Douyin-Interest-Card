# 创中兴趣卡落地页获取当前位置并展示地图

- Flow ID：`microapp-location-map`
- 场景：`microapp`
- 产品：创中兴趣卡落地页
- 能力：`tt.getLocation`、`map`；可选 `tt.createMapContext`

按本 Flow 的 `capability_ids` 和 `optional_capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；需要主动控制地图时再读取 `tt.createMapContext` 的检索结果，不要按能力名拼接文件路径。

1. 页面进入 loading，调用 `tt.getLocation`，坐标系使用 `gcj02`。
2. 成功后把同一组经纬度传给 Map 中心点和 `markers`。
3. 使用 MapContext 时，为 Map 设置稳定 `id`；挂载后用同一 `id` 调用 `tt.createMapContext`。
4. 失败时展示错误和重试入口，不生成兜底坐标；卸载后忽略未完成回调。
