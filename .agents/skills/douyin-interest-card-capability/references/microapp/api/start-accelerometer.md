# tt.startAccelerometer

开始监听加速度数据。具体加速度数据通过注册 tt.onAccelerometerChange 的回调方法来获取。

## 能力信息

- 调用入口：`tt.startAccelerometer`
- 调用形式：异步
- 能力分类：`device/jerkmeter`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/jerkmeter/tt-start-accelerometer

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
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "startAccelerometer:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "startAccelerometer:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 102701 | sensor disable | 传感器不可用 | - |
| 102703 | The accelerometer is running | 加速度数据监听已经进行中 | 避免重复调用 |
| 102780 | privacy permission is not authorized | 隐私协议授权拒绝 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 147279 | api scope is not declared in the privacy agreement | 开发者平台控制台没有配置隐私协议对应能力，请参考https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/open-capacity/basic-capacities/privacy-agreement | 请检查隐私协议配置是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/jerkmeter/tt-start-accelerometer/&prevLink=https://developer.open-douyin.com/ide/minicode/Jm4fMDS)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  startAccelerometer: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callStartAccelerometer(options: CapabilityOptions) {
  const result = taroRuntime.startAccelerometer({
    ...options,
    success: (value) => {
      console.log('tt.startAccelerometer success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.startAccelerometer fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.startAccelerometer return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
