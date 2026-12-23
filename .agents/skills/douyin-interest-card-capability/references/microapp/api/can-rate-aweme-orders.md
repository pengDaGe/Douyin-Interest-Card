# tt.canRateAwemeOrders

根据传入的订单列表，返回订单是否可以评价。该 API 只支持抖音宿主。

## 能力信息

- 调用入口：`tt.canRateAwemeOrders`
- 调用形式：异步
- 能力分类：`open-interface/rate`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/rate/can-rate-aweme-orders

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `orderIds` | array | 是 | - | 2.26.0 | 开发者的订单 id 的数组，比如 ['123', '456'] |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.26.0 | object 类型，属性如下： |
| `res.result` | array | 未标注 | - | 2.26.0 | 是否可以评价的数组，比如 [true,true, false] |
| `res.errMsg` | string | 未标注 | - | 2.26.0 | "canRateAwemeOrders:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.26.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.26.0 | "canRateAwemeOrders:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 140603 | canRateAwemeOrders:fail permission denied | 该小程序无接口权限，无本地生活服务商的权限 | 申请权限 |
| 140687 | canRateAwemeOrders:fail only available in douyin | 只支持抖音 | 在抖音调用 |
| 140605 | canRateAwemeOrders:fail order does not exist | 订单不存在 | 检查传入订单 |
| 140601 | canRateAwemeOrders:fail request fail | 请求失败 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 140602 | canRateAwemeOrders:fail orders not belong to this mini app | 不是这个小程序的订单 | - |
| 140604 | canRateAwemeOrders:fail get uid fail | 获取uid失败 | - |
| 140606 | canRateAwemeOrders:fail system error | 接口没返回data | - |
| 140699 | canRateAwemeOrders:fail params.xxx should be xx, but got xxx | 入参格式不对 | 检查入参 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/irgHo5p4)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  orderIds: unknown[]
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  canRateAwemeOrders: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCanRateAwemeOrders(options: CapabilityOptions) {
  const result = taroRuntime.canRateAwemeOrders({
    ...options,
    success: (value) => {
      console.log('tt.canRateAwemeOrders success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.canRateAwemeOrders fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.canRateAwemeOrders return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
