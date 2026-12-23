# tt.continueToPay

通过继续支付方法调起小程序收银台，引导用户支付未成功支付的订单。

## 能力信息

- 调用入口：`tt.continueToPay`
- 调用形式：异步
- 能力分类：`industry/trading-system/pay`
- 最低基础库：`2.51.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/industry/trading-system/pay/tt.continueToPay

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `orderId` | string | 否 | - | 2.51.0 | 内部商户订单号 |
| `outOrderNo` | string | 否 | - | 2.51.0 | 外部商户订单号 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

无。

### `fail`

调用失败时的回调函数

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 147004 | continueToPay:fail payment is cancelled | - | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  orderId?: string
  outOrderNo?: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  continueToPay: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callContinueToPay(options: CapabilityOptions) {
  const result = taroRuntime.continueToPay({
    ...options,
    success: (value) => {
      console.log('tt.continueToPay success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.continueToPay fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.continueToPay return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
