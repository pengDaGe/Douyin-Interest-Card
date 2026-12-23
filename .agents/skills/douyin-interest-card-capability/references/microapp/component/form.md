# form

表单，将组件内的用户输入的 switch 、 input 、 checkbox 、 slider 、 radio 、 picker 、 textarea 提交。

## 能力信息

- 原生标签：`<form>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/form

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `conversion-target` | number | 否 | 0 | 2.88.0 | 用于分发目的。取值：0 或 1，其中 0 表示默认，1 表示留资目标，需要和留资分发配置一起使用，详情见 留资分发配置 |
| `clue-component-id` | string | 否 | - | 2.88.0 | 用于分发目的。开发者在【 小程序开发者后台 ->进入目标小程序 ->运营 -> 流量配置 -> 抖音 -> 留资分发配置】复制创建的配置 ID，需要和留资分发配置一起使用，详情见 留资分发配置 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindsubmit` | function/event | 否 | 无 | 1.0.0 | 携带 form 中的数据触发 submit 事件，event.detail = {value : {'name': 'value'} , ...}。 |
| `bindreset` | function/event | 否 | 无 | 1.0.0 | 表单重置时会触发 reset 事件。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Button, Form } from '@tarojs/components'

export default function FormDemo() {
  const handleSubmit = (event: { detail?: unknown }) => console.log('form submit', event.detail)
  return <Form onSubmit={handleSubmit}><Button formType='submit'>提交</Button></Form>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
