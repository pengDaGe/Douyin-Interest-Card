# picker-view-column

滚动列，需要配合 picker-view 组件使用，作为 picker-view 其中的一列， 其高度会自动设置成与 picker-view 的高度保持一致。

## 能力信息

- 原生标签：`<picker-view-column>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/picker-view-column

## 属性

无。

## 事件

无。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { PickerViewColumn } from '@tarojs/components'

export default function PickerViewColumnDemo() {
  return <PickerViewColumn>能力示例</PickerViewColumn>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
