# canvas

画布。可使用 JS 操作 Canvas 上下文进行绘制。

## 能力信息

- Taro 组件：`Canvas`
- 能力分类：`canvas`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/canvas/canvas

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Canvas`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- 使用公共 `id` 标识节点，并在页面配置中设置 `renderOptions.lynx.enableCanvas = true`。

- OpenCard 2D Canvas 的方法范围不包含 `Canvas.createPath2D`、`Canvas.requestAnimationFrame` 和 `Canvas.cancelAnimationFrame`。
- 2D Canvas 通过首帧、定时器或点击触发离散重绘；业务层不绑定 move、drag、pan、swipe 等跟手交互。
- 条件渲染场景先挂载 Canvas 节点，再执行 `selectorQuery` 和初始化。
- 当前兴趣卡 Canvas 使用 `type="2d"`，并通过公共 `id` 标识节点；旧 `canvasId` 迁移为 `id`。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `type` | string | 是 | - | 1.78.0 | 兴趣卡使用 `2d`。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onTouchStart` | function/event | 否 | - | 1.78.0 | [v2]手指触摸动作开始 |
| `onTouchEnd` | function/event | 否 | - | 1.78.0 | [v2]手指触摸动作结束 |
| `onTouchCancel` | function/event | 否 | - | 1.78.0 | [v2]手指触摸动作被打断 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 148199 | update canvas-id attribute is undefined | 参数错误 | canvas-id 在 CanvasV1 中为必填 |

## Taro 代码示例

兴趣卡使用 `id` 和 `type='2d'`，并通过 `renderOptions.lynx.enableCanvas` 开启 Canvas 渲染。

```tsx
import { Canvas, View } from '@tarojs/components';

export default function CanvasDemo() {
  return (
    <View className='chart-container'>
      <Canvas id='trend-canvas' type='2d' />
    </View>
  );
}
```

```ts
export default definePageConfig({
  renderOptions: {
    lynx: { enableCanvas: true },
  },
});
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
