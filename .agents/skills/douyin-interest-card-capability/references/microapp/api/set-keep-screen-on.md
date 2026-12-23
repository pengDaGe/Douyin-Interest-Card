# tt.setKeepScreenOn

设置是否保持屏幕常亮状态。

## 能力信息

- 调用入口：`tt.setKeepScreenOn`
- 调用形式：异步
- 能力分类：`device/screen`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/screen/tt-set-keep-screen-on

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `keepScreenOn` | boolean | 否 | - | 1.0.0 | 是否保持屏幕常亮 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "setKeepScreenOn:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "setKeepScreenOn:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 116791 | Internal error: not found view | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/screen/tt-set-keep-screen-on/&prevLink=https://developer.open-douyin.com/ide/minicode/Jm4h7ES)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  keepScreenOn?: boolean
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  setKeepScreenOn: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetKeepScreenOn(options: CapabilityOptions) {
  const result = taroRuntime.setKeepScreenOn({
    ...options,
    success: (value) => {
      console.log('tt.setKeepScreenOn success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.setKeepScreenOn fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.setKeepScreenOn return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
