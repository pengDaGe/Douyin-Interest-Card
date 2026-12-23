# Lynx Canvas 接入

适用范围：Lynx 小程序主应用使用 Canvas V2。Feed Widget 按 OpenCard 的组件、配置与交互规则实现。

## 配置与初始化

- 页面开启 `renderOptions: { lynx: { enableCanvas: true } }`。仅 SAR 导出的游戏 Canvas 可省略此配置，同页其他 Canvas 仍需开启。节点挂载后，用 SelectorQuery 按 id 查询 `fields({ node: true, size: true })`，宽高非零时获取 context 并开始绘制。
- 用样式设置显示尺寸。布局变化后重新查询。`clientWidth`、`clientHeight` 只读。按像素比设置绘图缓冲区，接入游戏引擎时由引擎管理。
- 不使用 Canvas V1 调用链，包括 `canvas-id`、`Taro.createCanvasContext` 和 `ctx.draw()`。复用公共 canvas-2d 规则时跳过浏览器 DOM 和 pointer-events 分支。
- 初始化失败时有限重试，仍失败则显示错误和重试入口。页面隐藏时暂停绘制，恢复时继续，卸载时清理回调。

## 验证

检查首帧、交互、隐藏与恢复、卸载清理和失败重试。分别记录工程检查、PC 预览与真机结果。
