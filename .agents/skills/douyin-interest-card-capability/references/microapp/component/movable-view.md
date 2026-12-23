# movable-view

可移动的视图容器，在页面中可以拖拽滑动。movable-view 必须在 movable-area 组件中，并且必须是直接子节点，否则不能移动。

## 能力信息

- 原生标签：`<movable-view>`
- 能力分类：`view-container`
- 最低基础库：`2.25.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/view-container/movable-view

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `direction` | string | 否 | none | 2.25.0 | movable-view 的移动方向，属性值有 all、vertical、horizontal、none。 |
| `inertia` | boolean | 否 | false | 2.25.0 | movable-view 是否带有惯性。 |
| `out-of-bounds` | boolean | 否 | false | 2.25.0 | 超过可移动区域后，movable-view 是否还可以移动。 |
| `x` | unknown | 否 | 无 | 2.25.0 | 定义 x 轴方向的偏移，如果 x 的值不在可移动范围内，会自动移动到可移动范围；改变 x 的值会触发动画。 |
| `y` | unknown | 否 | 无 | 2.25.0 | 定义 y 轴方向的偏移，如果 y 的值不在可移动范围内，会自动移动到可移动范围；改变 y 的值会触发动画。 |
| `damping` | number | 否 | 20 | 2.25.0 | 阻尼系数，用于控制 x 或 y 改变时的动画和过界回弹的动画，值越大移动越快。 |
| `friction` | number | 否 | 2 | 2.25.0 | 摩擦系数，用于控制惯性滑动的动画，值越大摩擦力越大，滑动越快停止；必须大于 0，否则会被设置成默认值。 |
| `disabled` | boolean | 否 | false | 2.25.0 | 是否禁用。 |
| `scale` | boolean | 否 | false | 2.25.0 | 是否支持双指缩放，默认缩放手势生效区域是在 movable-view 内。 |
| `scale-min` | number | 否 | 0.5 | 2.25.0 | 定义缩放倍数最小值。 |
| `scale-max` | number | 否 | 10 | 2.25.0 | 定义缩放倍数最大值。 |
| `scale-value` | number | 否 | 1 | 2.25.0 | 定义缩放倍数，取值范围为 0.5 ~ 10。 |
| `animation` | boolean | 否 | true | 2.25.0 | 是否使用动画。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindchange` | function/event | 否 | 无 | 2.25.0 | 拖动过程中触发的事件。 |
| `bindscale` | function/event | 否 | 无 | 2.25.0 | 缩放过程中触发的事件。 |
| `bindhtouchmove` | function/event | 否 | 无 | 2.25.0 | 初次手指触摸后移动为横向的移动时触发。 |
| `bindvtouchmove` | function/event | 否 | 无 | 2.25.0 | 初次手指触摸后移动为纵向的移动时触发。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { MovableView } from '@tarojs/components'

export default function MovableViewDemo() {
  return <MovableView>能力示例</MovableView>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
