# diamond-balance

钻石余额充值组件， 可为小程序下用户展示其抖音钻石账户余额，并可支持随时充值， 具体接入流程参考 钻石余额组件接入指南

## 能力信息

- 原生标签：`<diamond-balance>`
- 能力分类：`industry/credit-products`
- 最低基础库：`3.51.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/industry/credit-products/diamond-balance

## 使用前检查

- 使用限制：仅支持ios系统，抖音版本32.4.0以上

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `custom-style` | object | 否 | - | 3.51.0 | 自定义样式 |
| `custom-style.fontSize` | string | 否 | - | 3.51.0 | 组件文字大小 |
| `custom-style.fontColor` | string | 否 | - | 3.51.0 | 组件文字颜色 |
| `custom-style.logoWidth` | string | 否 | - | 3.51.0 | 抖音钻石图标宽度 |
| `custom-style.logoHeight` | string | 否 | - | 3.51.0 | 抖音钻石图标高度 |
| `custom-style.arrowWidth` | string | 否 | - | 3.51.0 | 箭头宽度 |
| `custom-style.arrowHeight` | string | 否 | - | 3.51.0 | 箭头高度 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bind:success` | function/event | 否 | - | 3.51.0 | 用户钻石余额充值成功回调 |
| `bind:error` | function/event | 否 | - | 3.51.0 | 组件传入属性异常、组件内部发生异常时触发 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 174750 | Fail to get user balance info | 获取用户余额信息失败 | - |
| 174703 | Only support ios | 仅支持ios客户端使用 | - |
| 174750 | User is not login | 用户未登录 | - |

## Taro 代码示例

```tsx
import type { ElementType } from 'react'
const DiamondBalance = "diamond-balance" as unknown as ElementType<Record<string, unknown>>

export default function DiamondBalanceDemo() {
  return <DiamondBalance />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
