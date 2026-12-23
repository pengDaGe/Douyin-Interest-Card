# tt.vibrateShort

使手机发生较短时间的振动。Android 震动时间为 30ms，iOS 震动时间为 15ms。

## 能力信息

- 调用入口：`tt.vibrateShort`
- 调用形式：异步
- 能力分类：`device/shake`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/shake/tt-vibrate-short

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "vibrateShort:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "vibrateShort:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 119501 | vibrator disable | 振动器不可用 | - |
| 119583 | platform auth deny | 该小程序无 api 使用权限 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/shake/tt-vibrate-short/&prevLink=https://developer.open-douyin.com/ide/minicode/Jm4xmWM)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  vibrateShort: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callVibrateShort(options: CapabilityOptions) {
  const result = taroRuntime.vibrateShort({
    ...options,
    success: (value) => {
      console.log('tt.vibrateShort success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.vibrateShort fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.vibrateShort return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
