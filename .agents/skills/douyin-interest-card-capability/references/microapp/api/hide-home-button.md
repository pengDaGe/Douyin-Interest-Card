# tt.hideHomeButton

隐藏返回首页按钮。基础库 1.48.0 版本起，当用户打开的小程序最底层页面是非首页时，默认展示【返回首页】按钮，开发者可在页面 onShow 中调用 hideHomeButton 进行隐藏。 基础库 2.42.0 版本起，【返回首页】按钮 UI 改版，当用户打开小程序为一级页面，会露出小程序 logo，如果此时为非首页，点击 logo 会回到首页。此能力只能关闭返回首页的能力，但不影响左上角小程序 logo 按钮的露出。​

## 能力信息

- 调用入口：`tt.hideHomeButton`
- 调用形式：异步
- 能力分类：`interface/navigation-bar`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/navigation-bar/tt-hide-home-button

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.48.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.48.0 | "hideHomeButton:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.48.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.48.0 | "hideHomeButton:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 114199 | hideHomeButton:fail Can not find current page controller | 请在页面 onShow 中调用 hideHomeButton | - |
| 114102 | hideHomeButton:fail Can't get current render, the app may be in the background. | 小程序处于后台时调用了该api | 当小程序在前台时调用该api |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-hide-home-button&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  hideHomeButton: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callHideHomeButton(options: CapabilityOptions) {
  const result = taroRuntime.hideHomeButton({
    ...options,
    success: (value) => {
      console.log('tt.hideHomeButton success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.hideHomeButton fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.hideHomeButton return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
