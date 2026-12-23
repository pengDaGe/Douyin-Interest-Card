# 创中兴趣卡 OpenCard Canvas 节点初始化

- Flow ID：`opencard-canvas-init`
- 场景：`opencard`
- 产品：创中兴趣卡卡片
- 能力：`canvas`、`tt.createSelectorQuery`

按本 Flow 的 `capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；同时读取 `${SKILL_DIR}/references/opencard/runtime.md`。不要按能力名拼接文件路径。

1. 配置页面 `renderOptions.lynx.enableCanvas = true`，渲染有明确尺寸的 Canvas；2D 使用 `type="2d"`。
2. Canvas 挂载后，在组件顶层通过 `useCardTaro` 获取卡片实例并调用 `taro.createSelectorQuery()`。
3. 对 Canvas 节点读取 node、逻辑尺寸和显示区域，拿到结果后再初始化绘制和事件坐标换算。
4. 条件挂载时在节点入树后初始化；隐藏节点保持非零尺寸，不在节点不存在时无限重试。

不要调用浏览器 DOM API，也不要使用落地页全局 Taro 实例代替当前 Card 实例。
