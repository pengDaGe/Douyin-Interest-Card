# tt.rateAwemeOrder

根据传入的订单 id，跳转到抖音评价页面，供用户填写评价。待评价订单中的商品必须在 POI 商品库中，非商品库中的商品订单暂不支持该能力。

## 能力信息

- 调用入口：`tt.rateAwemeOrder`
- 调用形式：异步
- 能力分类：`open-interface/rate`
- 最低基础库：`2.26.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/rate/rate-aweme-order

## 使用前检查

- 使用限制：该 API 只支持抖音宿主。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `orderId` | string | 是 | - | 2.26.0 | 需要评价的订单 id（开发者自己的订单 id） |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.26.0 | object 类型，属性如下： |
| `res.unkown` | object | 未标注 | - | 2.26.0 | 无 |
| `res.unkown.result` | boolean | 未标注 | - | 2.26.0 | true 表示用户已经评价了（用户写完评价回到小程序），false 表示用户未评价（用户直接返回小程序） |
| `res.errMsg` | string | 未标注 | - | 2.26.0 | "rateAwemeOrder:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.26.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.26.0 | "rateAwemeOrder:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 10301 | rateAwemeOrder:fail feature is not supported in app | 宿主不支持 | - |
| 10601 | rateAwemeOrder:fail not login | 没有登陆 | - |
| 20001 | rateAwemeOrder:fail param should be xxx, but got xxx | 参数错误 | - |
| 21102 | rateAwemeOrder:fail canRateAwemeOrders should be called first | 没有提前调用 canRateAwemeOrders，导致没有 schema | - |
| 21103 | rateAwemeOrder:fail schema not found | 找不到订单对应的 schema，订单无法评价 | - |
| 21104 | rateAwemeOrder:fail permission denied | 开发者无权限 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/open-interface/rate/rate-aweme-order&prevLink=https://developer.open-douyin.com/ide/minicode/dB1syM1)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  orderId: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  rateAwemeOrder: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callRateAwemeOrder(options: CapabilityOptions) {
  const result = taroRuntime.rateAwemeOrder({
    ...options,
    success: (value) => {
      console.log('tt.rateAwemeOrder success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.rateAwemeOrder fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.rateAwemeOrder return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
