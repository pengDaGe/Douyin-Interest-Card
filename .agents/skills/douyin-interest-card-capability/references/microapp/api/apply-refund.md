# tt.applyRefund

通过申请退款方法可退款指定份数/指定金额的商品。

## 能力信息

- 调用入口：`tt.applyRefund`
- 调用形式：异步
- 能力分类：`industry/trading-system/reverse-trade`
- 最低基础库：`2.51.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/industry/trading-system/reverse-trade/tt.applyRefund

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

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/tt-follow-official-account&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  applyRefund: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callApplyRefund(options: CapabilityOptions) {
  const result = taroRuntime.applyRefund({
    ...options,
    success: (value) => {
      console.log('tt.applyRefund success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.applyRefund fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.applyRefund return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
