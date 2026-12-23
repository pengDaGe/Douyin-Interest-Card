# tt.showToast

显示灰色背景的消息提示框，用以提供成功、警告和错误等反馈信息。

## 能力信息

- 调用入口：`tt.showToast`
- 调用形式：异步
- 能力分类：`interface/interfeedback`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/interfeedback/tt-show-toast

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `image` | string | 否 | - | 2.62.0 | 自定义图标的本地路径，image 的优先级高于 icon |
| `mask` | boolean | 否 | false | 2.47.0 | 是否显示透明蒙层，防止触摸穿透 |
| `duration` | number | 否 | 1500 | 1.0.0 | 提示框停留时间，单位ms |
| `icon` | string | 否 | success | 1.0.0 | 图标，取值范围包括success,loading, none,fail |
| `title` | string | 是 | - | 1.0.0 | 内容 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "showToast:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "showToast:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 104299 | showToast:fail title is invalid,showLoading:fail title is invalid,showToast:fail params.duration should be number,showToast:fail params.image should be string,showToast:fail params.mask should be boolean,showToast:fail image is invalid,showToast:fail params.title should be string | 参数非法 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/tt-show-toast&codes_select=js,ttml&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Finterface%2Finterfeedback%2Ftt-show-toast%2F)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  image?: string
  mask?: boolean
  duration?: number
  icon?: string
  title: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  showToast: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callShowToast(options: CapabilityOptions) {
  const result = taroRuntime.showToast({
    ...options,
    success: (value) => {
      console.log('tt.showToast success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.showToast fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.showToast return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
