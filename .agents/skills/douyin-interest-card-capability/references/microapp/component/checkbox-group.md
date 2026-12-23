# checkbox-group

多项选择器组，内部由多个 checkbox 组成。

## 能力信息

- 原生标签：`<checkbox-group>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/checkbox-group

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `name` | string | 否 | 无 | 1.0.0 | 用于 form 组件，在表单提交事件中作为提交数据的 key 值。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindchange` | function/event | 否 | 无 | 1.0.0 | checkbox-group 中选中项发生改变时触发 change 事件。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { CheckboxGroup } from '@tarojs/components'

export default function CheckboxGroupDemo() {
  return <CheckboxGroup>能力示例</CheckboxGroup>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
