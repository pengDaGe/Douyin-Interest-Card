# tt.setPageInfo

​设置页面 Web 化后的页面信息。​

## 能力信息

- 调用入口：`tt.setPageInfo`
- 调用形式：异步
- 能力分类：`foundation`
- 最低基础库：`3.22.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/tt-set-page-info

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
| 168599 | params.xxx should be xxx, but got xxx | 入参类型错误 | 检查入参 |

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
  setPageInfo: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetPageInfo(options: CapabilityOptions) {
  const result = taroRuntime.setPageInfo({
    ...options,
    success: (value) => {
      console.log('tt.setPageInfo success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.setPageInfo fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.setPageInfo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
