# consume-card

前端模板提供了一个组件consume-card，开发者通过使用该组件展现抖音码，用户通过抖音码可到店核销。

## 能力信息

- 原生标签：`<consume-card>`
- 能力分类：`industry/trading-system`
- 最低基础库：`2.51.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/industry/trading-system/consume-card

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `order-id` | string | 是 | 无 | 2.50.0 | 开发者系统订单号outOrderNo |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bind:consume` | function/event | 否 | event | 2.50.0 | 核销订单后触发 |
| `bind:refund` | function/event | 否 | event | 2.50.0 | 申请退款时触发的方法 |
| `bind:applyrefund` | function/event | 否 | event | 2.50.0 | 点击申请退款时触发的方法 |
| `bind:error` | function/event | 否 | event | 2.50.0 | 错误发生时的回调（errNo,errMsg，errLogId），参见 bind:error 报错信息 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import type { ElementType } from 'react'
const ConsumeCard = "consume-card" as unknown as ElementType<Record<string, unknown>>

type DemoProps = { orderId: string }

export default function ConsumeCardDemo({ orderId }: DemoProps) {
  return <ConsumeCard orderId={orderId} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
