# tt.openEcIm

提供从小程序跳转到小店客服页面的能力。仅支持抖音 APP 和 抖音极速版 APP。

## 能力信息

- 调用入口：`tt.openEcIm`
- 调用形式：异步
- 能力分类：`open-interface/e-commerce/traffic-guidance`
- 最低基础库：`2.74.0.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/e-commerce/traffic-guidance/open-ec-im

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `orderId` | string | 否 | -- | 抖音 1.96.0，抖音极速版 2 | 需要客服服务的订单 id |
| `promotionId` | string | 否 | -- | 抖音 1.96.0，抖音极速版 2 | 需要客服服务的商品 id |
| `shopId` | string | 是 | -- | 抖音 1.96.0，抖音极速版 2 | 当前小程序绑定的抖音小店 id |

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
  orderId?: string
  promotionId?: string
  shopId: string
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  openEcIm: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenEcIm(options: CapabilityOptions) {
  const result = taroRuntime.openEcIm({
    ...options,
  })
  console.log('tt.openEcIm return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
