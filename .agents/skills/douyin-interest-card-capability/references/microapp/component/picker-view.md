# picker-view

picker-view 是嵌入页面的滚动选择器。子组件必须是 picker-view-column 。

## 能力信息

- 原生标签：`<picker-view>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/picker-view

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `value` | unknown | 是 | - | 1.0.0 | 设置选择器中被选中的元素，value[i] 表示 picker-view 内的第 i 个 picker-view-column 选中第 value[i] 项元素（下标从 0 开始）。如果 value[i] 大于 picker-view-colum 可选项长度时，选择最后一项。 |
| `indicator-style` | string | 否 | - | 1.0.0 | 设置选择器中选中框的样式。 |
| `indicator-class` | string | 否 | - | 2.61.0 | 设置选择器中间选中框的类名。 |
| `mask-style` | string | 否 | - | 1.0.0 | 设置蒙层的样式。 |
| `mask-class` | string | 否 | - | 2.61.0 | 设置蒙层的类名。 |
| `immediate-change` | boolean | 否 | false | 2.61.0 | 设置是否在手指松开时立即触发 change 事件。若将 immediate-change 设置为 false，则会在滚动动画结束时触发 change 事件。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindchange` | function/event | 否 | - | 1.0.0 | 滚动选择时触发 change 事件回调。 |
| `bindpickstart` | function/event | 否 | - | 2.61.0 | 当滚动选择开始时触发 pickstart 事件回调。 |
| `bindpickend` | function/event | 否 | - | 2.61.0 | 当滚动动画结束时触发 pickend 事件回调（在 change 事件回调之后触发）。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { PickerView } from '@tarojs/components'

export default function PickerViewDemo() {
  return <PickerView>能力示例</PickerView>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
