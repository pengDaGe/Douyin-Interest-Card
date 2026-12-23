# 创中兴趣卡落地页 Canvas 节点初始化

- Flow ID：`microapp-canvas-init`
- 场景：`microapp`
- 产品：创中兴趣卡落地页
- 能力：`canvas`、`tt.createSelectorQuery`、`tt.NodesRef.fields`、`tt.NodesRef.boundingClientRect`、`tt.SelectorQuery.exec`

按本 Flow 的 `capability_ids` 和 `optional_capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；不要按能力名拼接文件路径。

1. 渲染 `Canvas type="2d"` 并保证节点已挂载、尺寸非零。
2. 调用 `Taro.createSelectorQuery()`，选择 Canvas 节点。
3. 对同一 NodesRef 调用 `fields({ node: true, size: true })` 和 `boundingClientRect()`。
4. 调用 `exec`，同时取得 canvas node、逻辑尺寸和显示区域后再初始化绘制与坐标换算。

条件挂载时在节点入树后的 effect 中初始化并有限重试；不要使用 DOM 查询或 DOM ref 作为 H5 分支。
