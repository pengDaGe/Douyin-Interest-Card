# tt.navigateBackMiniProgram

返回到跳转来的上一个小程序。

## 能力信息

- 调用入口：`tt.navigateBackMiniProgram`
- 调用形式：异步
- 能力分类：`open-interface/mini-app-forward`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/mini-app-forward/tt-navigate-back-mini-program

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `extraData` | object | 否 | - | 1.15.0 | 需要返回给上一个小程序的数据，上一个小程序可在 App.onShow 中获取到这份数据 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "navigateBackMiniProgram:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "navigateBackMiniProgram:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 113483 | navigateBackMiniProgram:fail platform auth deny | 开发者错误，没有申请appid的权限 | 请查看能力对应文档，申请对应的能力白名单 |
| 113401 | navigateBackMiniProgram:fail not open by NavigateToMiniProgram | 该小程序不是由互跳打开的 | 该小程序不是由互跳打开的 |
| 113491 | navigateBackMiniProgram:fail Internal error: client trigger navigateBack Fail | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/open-interface/mini-app-forward/tt-navigate-back-mini-program/&prevLink=https://developer.open-douyin.com/ide/minicode/JmXbwLC)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  extraData?: Record<string, unknown>
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  navigateBackMiniProgram: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callNavigateBackMiniProgram(options: CapabilityOptions) {
  const result = taroRuntime.navigateBackMiniProgram({
    ...options,
    success: (value) => {
      console.log('tt.navigateBackMiniProgram success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.navigateBackMiniProgram fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.navigateBackMiniProgram return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
