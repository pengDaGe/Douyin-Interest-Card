# movable-area

movable-view 的可移动区域。

## 能力信息

- 原生标签：`<movable-area>`
- 能力分类：`view-container`
- 最低基础库：`2.25.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/view-container/movable-area

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `scale-area` | boolean | 否 | false | 2.25.0 | 当里面的 movable-view 设置为支持双指缩放时，设置此值可将缩放手势生效区域修改为整个 movable-area。 |

## 事件

无。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { MovableArea } from '@tarojs/components'

export default function MovableAreaDemo() {
  return <MovableArea>能力示例</MovableArea>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
