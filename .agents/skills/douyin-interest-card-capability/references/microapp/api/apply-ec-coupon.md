# tt.applyEcCoupon

提供开发者发放抖店优惠券能力，仅支持抖音 APP 和抖音极速版 APP。

## 能力信息

- 调用入口：`tt.applyEcCoupon`
- 调用形式：异步
- 能力分类：`open-interface/e-commerce/equity-write-off`
- 最低基础库：`2.74.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/e-commerce/equity-write-off/applyEcCoupon

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `shopId` | string | 是 | -- | 2.48.0 | 当前小程序绑定的抖音小店id |
| `couponMetaId` | string | 是 | -- | 2.48.0 | 本次发放券的券批次id |
| `couponCount` | number | 是 | 1 | 2.78.0 | 本次发放券的券数量 |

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

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/tt-follow-official-account&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  shopId: string
  couponMetaId: string
  couponCount: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  applyEcCoupon: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callApplyEcCoupon(options: CapabilityOptions) {
  const result = taroRuntime.applyEcCoupon({
    ...options,
    success: (value) => {
      console.log('tt.applyEcCoupon success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.applyEcCoupon fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.applyEcCoupon return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
