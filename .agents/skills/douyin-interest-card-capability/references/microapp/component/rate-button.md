# rate-button

团购订单使用该组件时无需修改，可跳过“使用指南”这个步骤

## 能力信息

- 原生标签：`<rate-button>`
- 能力分类：`industry/evolution`
- 最低基础库：`2.68.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/industry/evolution/rate-button

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `order-id` | string | 是 | 无 | 2.68.0 | 开发者订单id |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bind:init` | function/event | 否 | 无 | 2.68.0 | 按钮得到初始化状态时触发详见 bind:init 说明 |
| `bind:success` | function/event | 否 | 无 | 2.68.0 | 从评价填写页面返回订单详情页时已评价时触发详见 bind:success 说明 |
| `bind:error` | function/event | 否 | 无 | 2.68.0 | 组件内部失败回调详见 bind:error 说明 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 150401 | 系统错误 | - | - |

## Taro 代码示例

```tsx
import type { ElementType } from 'react'
const RateButton = "rate-button" as unknown as ElementType<Record<string, unknown>>

type DemoProps = { orderId: string }

export default function RateButtonDemo({ orderId }: DemoProps) {
  return <RateButton orderId={orderId} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
