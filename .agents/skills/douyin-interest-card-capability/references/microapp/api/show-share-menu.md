# tt.showShareMenu

显示当前小程序页面的“分享按钮”和“拍抖音按钮”

## 能力信息

- 调用入口：`tt.showShareMenu`
- 调用形式：异步
- 能力分类：`retweet`
- 最低基础库：`1.5.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/retweet/tt-show-share-menu

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `menus` | array | 否 | - | 2.28.0 | 需要展示的转发按钮名称列表。详情见 menus 说明 |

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
| 117099 | Unsupport menu | 入参menu无效 | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  menus?: unknown[]
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  showShareMenu: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callShowShareMenu(options: CapabilityOptions) {
  const result = taroRuntime.showShareMenu({
    ...options,
    success: (value) => {
      console.log('tt.showShareMenu success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.showShareMenu fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.showShareMenu return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
