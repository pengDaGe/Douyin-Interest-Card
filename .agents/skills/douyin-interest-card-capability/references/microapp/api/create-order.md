# tt.createOrder

提供开发者交易系统中预下单能力，开发者通过调用该方法生成订单后，会调起小程序收银台进行支付。

## 能力信息

- 调用入口：`tt.createOrder`
- 调用形式：异步
- 能力分类：`industry/trading-system/pre-order`
- 最低基础库：`2.51.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/industry/trading-system/pre-order/tt.createorder

## 参数

无。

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

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  createOrder: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateOrder(options: CapabilityOptions) {
  const result = taroRuntime.createOrder({
    ...options,
    success: (value) => {
      console.log('tt.createOrder success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.createOrder fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.createOrder return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
