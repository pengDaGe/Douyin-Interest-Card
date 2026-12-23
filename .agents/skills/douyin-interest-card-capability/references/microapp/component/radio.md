# radio

单项选择器。

## 能力信息

- 原生标签：`<radio>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/radio

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `value` | string | 否 | 无 | 1.0.0 | radio 标识。当该 radio 选中时， radio-group 的 change 事件会携带 radio 的 value。 |
| `checked` | boolean | 否 | false | 1.0.0 | 当前是否选中。 |
| `disabled` | boolean | 否 | false | 1.0.0 | 是否禁用。 |
| `color` | unknown | 否 | #F85959 | 1.0.0 | radio 的颜色，同 CSS 的 color 。 |

## 事件

无。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Radio } from '@tarojs/components'

export default function RadioDemo() {
  return <Radio value='option-a' checked />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
