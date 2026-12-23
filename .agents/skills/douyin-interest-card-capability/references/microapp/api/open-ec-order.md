# tt.openEcOrder

提供从小程序跳转到抖音小店提交订单页能力，仅支持抖音 APP 和抖音极速版 APP。

## 能力信息

- 调用入口：`tt.openEcOrder`
- 调用形式：异步
- 能力分类：`open-interface/e-commerce`
- 最低基础库：`2.74.0.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/e-commerce/tt.openEcOrder

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `shopId` | string | 是 | -- | 2.44.0 | 当前小程序绑定的抖音小店id |
| `productId` | string | 是 | -- | 2.44.0 | 当前小程序提交订单的商品id |
| `skuId` | string | 是 | -- | 2.44.0 | 当前小程序提交订单的商品skuId |
| `skuAmount` | number | 是 | -- | 2.44.0 | 当前小程序提交订单的商品sku的数量 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  shopId: string
  productId: string
  skuId: string
  skuAmount: number
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  openEcOrder: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenEcOrder(options: CapabilityOptions) {
  const result = taroRuntime.openEcOrder({
    ...options,
  })
  console.log('tt.openEcOrder return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
