# 兴趣卡 OpenCard 组件公共规则

本文件维护所有兴趣卡 OpenCard 组件共用的选择和使用规则。具体组件的属性、事件、代码示例与组件专属限制，按 `references/opencard/component/capability-index.json` 检索后读取对应原子详情。

## 可用组件

当前组件白名单为：`Text`、`View`、`Image`、`Icon`、`Map`、`Video`、`ChannelVideo`、`Swiper`、`SwiperItem`、`Slider`、`Progress`、`Button`、`Switch`、`Radio`、`RadioGroup`、`Checkbox`、`CheckboxGroup`、`Form`、`Label`、`Input`、`Textarea`、`Canvas`。

- 业务组件从 `@tarojs/components` 按需导入。
- 页面结构使用上述 Taro 组件表达；图片使用 PNG、JPG、WebP 等位图资源，可播放媒体 URL 使用 `Video`，抖音作品 ID 使用 `ChannelVideo`。
- 固定卡片内容超出时，优先减少、摘要或切换局部状态；横向轮播使用 `Swiper`，数值选择使用 `Slider`。
- SVG 资源、`ScrollView`、`MovableArea`、`MovableView`、浏览器 HTML 标签和原生 SVG 标签不属于当前可用范围。

## 公共属性与事件

- 可用组件支持 Taro 常规 `className`、`style`、`id`、`data-*` 等公共属性。
- 静态样式使用 `className`；`style` 用于动态几何值或平台补丁。
- 首屏 Actual FMP 使用 `__lynx_timing_flag` 标记在一个真实 Taro 节点上。
- 点击、按压、聚焦和局部状态切换使用离散事件；轮播和数值选择分别使用 `Swiper`、`Slider` 自身事件。
- 组件事件的 `target`、`currentTarget` 不提供 `offsetLeft`、`offsetTop`。需要节点位置时，通过 `useCardTaro` 取得的 `taro.createSelectorQuery()` 选择节点并调用 `boundingClientRect`。
- 触摸事件的 `touches`、`changedTouches` 不提供 `force`，交互逻辑不读取该字段。
- 组件专属属性和事件仅使用原子详情中“OpenCard 可用属性”“OpenCard 可用事件”列出的字段。

## 读取流程

1. 在组件索引中按中文用途、组件名、属性或事件检索。
2. 读取命中组件的原子详情。
3. 同时应用本文件的公共规则和原子详情中的组件专属规则。
4. 在真机触发关键事件，通过 `console.log` 或 `console.error` 核对 `event.detail`。
