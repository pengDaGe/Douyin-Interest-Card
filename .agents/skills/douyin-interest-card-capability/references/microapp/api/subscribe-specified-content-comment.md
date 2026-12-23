# tt.subscribeSpecifiedContentComment

订阅指定内容的文字评论。

## 能力信息

- 调用入口：`tt.subscribeSpecifiedContentComment`
- 调用形式：异步
- 能力分类：`open-interface/live/specified-comment`
- 最低基础库：`2.28.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/live/specified-comment/tt-subscribe-specified-content-comment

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
  subscribeSpecifiedContentComment: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSubscribeSpecifiedContentComment(options: CapabilityOptions) {
  const result = taroRuntime.subscribeSpecifiedContentComment({
    ...options,
    success: (value) => {
      console.log('tt.subscribeSpecifiedContentComment success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.subscribeSpecifiedContentComment fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.subscribeSpecifiedContentComment return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
