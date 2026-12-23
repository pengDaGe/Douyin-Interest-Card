# tt.setScreenBrightness

设置屏幕亮度。

## 能力信息

- 调用入口：`tt.setScreenBrightness`
- 调用形式：异步
- 能力分类：`device/screen`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/screen/tt-set-screen-brightness

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `value` | number | 是 | - | 1.79.0 | 屏幕亮度值，范围 0 ～ 1。（0 最暗，1 最亮） |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.79.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.79.0 | "setScreenBrightness:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.79.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.79.0 | "setScreenBrightness:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 116394 | app in background | 小程序在后台 | - |
| 116399 | params value is required | 参数错误 | 请根据错误信息修改参数类型 |
| 116399 | value should be number, but got %s | 参数错误 | 请根据错误信息修改参数类型 |
| 116399 | params value type is not a number type | 参数错误 | 请根据错误信息修改参数类型 |
| 116399 | param value is not within expected range 0 to 1 | 参数错误 | 请根据错误信息修改参数类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/screen/tt-set-screen-brightness/&prevLink=https://developer.open-douyin.com/ide/minicode/Jm4BDT4)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  value: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  setScreenBrightness: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetScreenBrightness(options: CapabilityOptions) {
  const result = taroRuntime.setScreenBrightness({
    ...options,
    success: (value) => {
      console.log('tt.setScreenBrightness success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.setScreenBrightness fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.setScreenBrightness return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
