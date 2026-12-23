# tt.showLoading

显示灰色背景的 loading 提示框。该提示框 不会 主动隐藏。

## 能力信息

- 调用入口：`tt.showLoading`
- 调用形式：异步
- 能力分类：`interface/interfeedback`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/interfeedback/tt-show-loading

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `mask` | boolean | 否 | false | 2.47.0 | 是否显示透明蒙层，防止触摸穿透 |
| `title` | string | 是 | - | 1.0.0 | 内容，最多显示 8 个汉字长度的文本 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "showLoading:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "showLoading:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 146999 | showLoading:fail params.title should be string,showLoading:fail params.mask should be boolean | 参数校验错误 | - |
| 104299 | showToast:fail title is invalid,showLoading:fail title is invalid,showToast:fail params.duration should be number,showToast:fail params.image should be string,showToast:fail params.mask should be boolean,showToast:fail image is invalid,showToast:fail params.title should be string | 参数校验错误 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/tt-show-loading&codes_select=ttml,ttss,js&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Finterface%2Finterfeedback%2Ftt-show-loading)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  mask?: boolean
  title: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  showLoading: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callShowLoading(options: CapabilityOptions) {
  const result = taroRuntime.showLoading({
    ...options,
    success: (value) => {
      console.log('tt.showLoading success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.showLoading fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.showLoading return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
