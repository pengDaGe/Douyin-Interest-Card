# tt.hideLoading

隐藏 loading 提示框。

## 能力信息

- 调用入口：`tt.hideLoading`
- 调用形式：异步
- 能力分类：`interface/interfeedback`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/interfeedback/tt-hide-loading

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `noConflict` | boolean | 否 | false | 2.62.0 | 目前 toast 和 loading 相关接口可以相互混用，此参数设置为 true 时可以取消混用特性 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "hideLoading:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "hideLoading:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 157799 | hideLoading:fail params.noConflict should be boolean | 参数校验未通过 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/tt-hide-loading&codes_select=ttml,ttss,js&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Finterface%2Finterfeedback%2Ftt-hide-loading)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  noConflict?: boolean
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  hideLoading: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callHideLoading(options: CapabilityOptions) {
  const result = taroRuntime.hideLoading({
    ...options,
    success: (value) => {
      console.log('tt.hideLoading success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.hideLoading fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.hideLoading return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
