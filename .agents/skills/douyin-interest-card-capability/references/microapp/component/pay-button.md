# pay-button

使用此组件参考 交易系统组件开发指南 完成前置配置。

## 能力信息

- 原生标签：`<pay-button>`
- 能力分类：`industry/trading-system`
- 最低基础库：`2.43.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/industry/trading-system/pay-button

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `mode` | number | 否 | 1 | 2.43.0 | 组件的使用模式 1：已下单<br>2：未下单 |
| `goods-id` | string | 否 | 无 | 2.43.0 | 商品id mode 为 2 时，该属性必传<br>商品库商品传 spuid，非商品库商品传开发者订单系统商品号。<br>课程库商品传product_id，注意需要将product_id从int64类型转换成string传入<br>字段长度为1～64字节，详见 Bug & Tip |
| `order-status` | number | 否 | 0 | 2.43.0 | 已下单场景mode = 1下，细分订单状态order-status 0：继续支付<br>1：申请退款<br>2：退款中<br>3：退款成功<br>4：退款失败 |
| `order-id` | string | 否 | 无 | 2.43.0 | 开发者订单系统的交易订单号；已下单场景mode = 1下，为以下订单状态时，该属性必传： 继续支付（order-status 为 0）<br>申请退款（order-status 为 1） |
| `refund-id` | string | 否 | 无 | 2.43.0 | 开发者订单系统的退款单号，用于查看退款详情；已下单场景mode = 1下，为以下订单状态时，该属性必传： 退款中（order-status 为 2）<br>退款成功（order-status 为 3）<br>退款失败（order-status 为 4） |
| `biz-line` | number | 否 | 1 | 2.54.0 | 业务线类型 1：团购<br>2：泛知识 |
| `marketing-ready` | boolean | 否 | false | 2.43.0 | 是否配置了营销扩展点 true：已配置营销扩展点，进行营销展现并进行营销优惠计算<br>false: 未配置，不展现营销信息<br>特别提醒，传 true 时，必须接入营销扩展点 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bind:getgoodsinfo` | function/event | 否 | 无 | 2.43.0 | 获取商品信息 mode 为 2 时，该属性必传<br>详见 bind:getgoodsinfo 说明 |
| `bind:placeorder` | function/event | 否 | 无 | 2.43.0 | 跳转至提单页前的准备工作 mode 为 2 时，该属性必传<br>内容取决于开发者，但下单需要用户处于登录状态<br>详见 bind:placeorder 说明 |
| `bind:error` | function/event | 否 | 无 | 2.43.0 | 组件传入属性异常、组件内部发生异常时触发<br>具体报错内容见 bind:error 报错信息 |
| `bind:applyrefund` | function/event | 否 | 无 | 2.43.0 | 透传退款参数 用于申请退款场景<br>开发者可以在该方法中，通过返回一个对象，定义一些透传信息。前端模板会将返回的对象通过 JSON.stringify 进行序列化，序列化的字符串会作为申请退款时的 cp_extra 参数，透传给开发者服务端。<br>详见 bind:applyrefund 说明 |
| `bind:refund` | function/event | 否 | 无 | 2.43.0 | 退款回调 用于申请退款场景<br>开发者可以在该方法中，根据提交退款申请的状态返回值，实现开发者自定义的逻辑<br>详见 bind:refund 说明 |
| `bind:pay` | function/event | 否 | 无 | 2.43.0 | 支付回调 用于立即抢购、继续支付场景<br>开发者可以在该方法中，根据支付状态返回值，实现开发者自定义的逻辑 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 149704 | Querying goodsInfo | - | - |
| 149705 | Query goodsInfo fail | - | - |
| 149707 | continue to pay method is failed | - | - |

## Taro 代码示例

```tsx
import type { ElementType } from 'react'
const PayButton = "pay-button" as unknown as ElementType<Record<string, unknown>>

type DemoProps = { orderId: string }

export default function PayButtonDemo({ orderId }: DemoProps) {
  return <PayButton orderId={orderId} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
