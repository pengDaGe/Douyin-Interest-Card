# 创中 OpenCard 获取当前位置并展示地图

- Flow ID：`opencard-location-map`
- 场景：`opencard`
- 产品：创中兴趣卡卡片
- 能力：`tt.getLocation`、`map`；可选 `tt.createMapContext`

按本 Flow 的 `capability_ids` 和 `optional_capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；同时读取 `${SKILL_DIR}/references/opencard/runtime.md`。需要主动控制地图时再读取 `tt.createMapContext` 的检索结果，不要按能力名拼接文件路径。

1. 在 React 组件顶层调用 `useCardTaro`，通过当前兴趣卡实例的 `taro.getLocation({ type: 'gcj02' })` 获取位置。
2. 成功后把同一组 `latitude`、`longitude` 传给 `Map` 的中心点和 `markers`。
3. 使用 MapContext 时，为 `Map` 设置稳定 `id`；组件挂载后在同一个 `useCardTaro` 回调中用 `taro.createMapContext(id)` 创建上下文。
4. 定位失败时展示错误和重试入口，不生成兜底坐标。

禁止使用根级 `Taro` 或全局 `tt`；真机验证成功、拒绝定位和重试。
