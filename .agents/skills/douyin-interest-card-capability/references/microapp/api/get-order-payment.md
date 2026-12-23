# tt.getOrderPayment

拉起用户支付收银台。

## 能力信息

- 调用入口：`tt.getOrderPayment`
- 调用形式：异步
- 能力分类：`industry/general_trade/create_order`
- 最低基础库：`2.74.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/industry/general_trade/create_order/get-order-payment

## 使用前检查

- 使用限制：最低支持版本上注明行业 SDK ，表示仅在行业 SDK 上才支持，需要在代码中配置行业 SDK 的权限： 行业 SDK 的权限配置 。当完成行业 SDK 的权限配置后，可通过 tt.canIUse('getOrderPayment') 判断该 API 是否可用。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `orderId` | string | 是 | 无 | 2.74.0 | 抖音开放平台内部的交易订单号，len(orderId) <= 64byte，示例：motb37468756987 |

## 返回值

无。

## 回调

### `success`

接口调用成功的回调函数 重要提示：success 回调仅代表 js_api 调用成功，不可用于判断用户实际支付成功，支付成功判断请开发者以服务端支付成功回调为准。

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `orderId` | string | 未标注 | - | 2.74.0 | 抖音开放平台内部的交易订单号，len(orderId) <= 64byte，示例：motb37468756987 |
| `logId` | string | 未标注 | - | 2.74.0 | 可供服务端排查问题 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `errNo` | string | 未标注 | - | 2.74.0 | 错误码，对应信息可查看 errNo 说明 |
| `errMsg` | string | 未标注 | - | 2.74.0 | 错误信息提示 |
| `logId` | string | 未标注 | - | 2.74.0 | 当请求支付失败时会提供该数据，可供服务端排查问题 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 10000 | getOrderPayment:fail 参数错误 | 参数错误 | - |
| 10401 | getOrderPayment:fail internal error | 请求异常，可重试或升级APP | - |
| 11001 | getOrderPayment:fail 访问未授权 | 访问未授权 | - |
| 12002 | getOrderPayment:fail 账号行为异常 | 账号行为异常 | - |
| 13000 | getOrderPayment:fail 系统错误 | 系统错误 | - |
| 20000 | getOrderPayment:fail 订单不存在 | 订单不存在 | - |
| 21012 | getOrderPayment:fail 创建订单失败，请稍后重试 | 创建订单失败，请稍后重试 | - |
| 21046 | getOrderPayment:fail 订单收款商户号不合法 | 订单收款商户号不合法 | - |
| 21550 | getOrderPayment:fail not login | 请用真机调试或者参考 常见问题 | - |
| 26001 | getOrderPayment:fail 当前订单状态不可支付 | 当前订单状态不可支付 | - |
| 26003 | getOrderPayment:fail 小程序违规，支付能力被封禁 | 小程序违规，支付能力被封禁 | - |
| 26005 | getOrderPayment:fail 无可用支付方式 | 无可用支付方式 | - |
| 26006 | getOrderPayment:fail 商户号与小程序的支付产品不一致 | 商户号与小程序的支付产品不一致 | - |
| 1 | getOrderPayment:fail payment timeout | 支付超时 | - |
| 2 | getOrderPayment:fail payment fail | 支付失败 | - |
| 3 | getOrderPayment:fail payment closure | 支付关闭 | - |
| 4 | getOrderPayment:fail payment cancellation | 支付取消 | - |
| 9 | getOrderPayment:fail order status should be obtained by the developer | 建议开发者自行通过服务端的 订单查询接口 获取订单状态 | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  orderId: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getOrderPayment: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetOrderPayment(options: CapabilityOptions) {
  const result = taroRuntime.getOrderPayment({
    ...options,
    success: (value) => {
      console.log('tt.getOrderPayment success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getOrderPayment fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getOrderPayment return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
