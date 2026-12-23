# picker

从底部弹起的滚动选择器，现支持五种选择器，通过 mode 属性来设置，分别是 selector 普通选择器，multiSelector 多列选择器，time 时间选择器，date 日期选择器，region 省市区选择器，默认是 selector 普通选择器。

## 能力信息

- 原生标签：`<picker>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/picker

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `mode` | enum | 否 | selector | 1.0.0 | 选择器类型，详见 mode 的合法值 。 |
| `disabled` | boolean | 否 | false | 1.0.0 | 是否禁用 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindcancel` | function/event | 否 | 无 | 1.0.0 | 取消选择收起 picker 时触发 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 149801 | picker already exist | picker已经存在 | - |

## Taro 代码示例

```tsx
import { Picker } from '@tarojs/components'

const handleEvent = (event: { detail?: unknown }) => {
  console.log('picker event', event.detail)
}

export default function PickerDemo() {
  return <Picker range={['选项 A', '选项 B']} onChange={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
