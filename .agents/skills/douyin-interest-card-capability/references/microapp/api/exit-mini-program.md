# tt.exitMiniProgram

退出当前小程序到后台。

## 能力信息

- 调用入口：`tt.exitMiniProgram`
- 调用形式：异步
- 能力分类：`foundation/lifecycle`
- 最低基础库：`1.12.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/lifecycle/tt-exit-mini-program

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.12.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.12.0 | "exitMiniProgram:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.12.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.12.0 | "exitMiniProgram:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 105899 | params %@ type is not Boolean type | 参数校验 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/foundation/lifecycle/tt-exit-mini-program&prevLink=https://developer.open-douyin.com/ide/minicode/JmXnN6s)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  exitMiniProgram: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callExitMiniProgram(options: CapabilityOptions) {
  const result = taroRuntime.exitMiniProgram({
    ...options,
    success: (value) => {
      console.log('tt.exitMiniProgram success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.exitMiniProgram fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.exitMiniProgram return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
