# tt.openDouyinOrderList

提供从小程序跳转到抖音订单列表页的能力。仅支持抖音 APP 和 抖音极速版 APP。

## 能力信息

- 调用入口：`tt.openDouyinOrderList`
- 调用形式：异步
- 能力分类：`open-interface/e-commerce/traffic-guidance`
- 最低基础库：`2.74.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/e-commerce/traffic-guidance/tt-open-douyin-order-list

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

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 153396 | openDouyinOrderList:fail The session id is unavailable, please check login status | 开发者错误，开发者可以通过调用 tt.login 帮助用户登录 | 用户未登录，可通过调用 tt.login 帮助用户登录 |
| 153387 | The feature is not supported in app | 宿主不支持 | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  openDouyinOrderList: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenDouyinOrderList(options: CapabilityOptions) {
  const result = taroRuntime.openDouyinOrderList({
    ...options,
    success: (value) => {
      console.log('tt.openDouyinOrderList success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.openDouyinOrderList fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.openDouyinOrderList return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
