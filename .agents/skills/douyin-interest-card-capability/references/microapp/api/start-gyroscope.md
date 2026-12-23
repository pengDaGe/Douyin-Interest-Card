# tt.startGyroscope

创建陀螺仪实例，准备获取陀螺仪数据。

## 能力信息

- 调用入口：`tt.startGyroscope`
- 调用形式：异步
- 能力分类：`device/gyroscope`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/gyroscope/tt-start-gyroscope

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `interval` | number | 否 | 50 | 2.87.0 | 获取陀螺仪数据的间隔时间，单位为毫秒（ms），默认大小为 50，最小值为 50。 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.87.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.87.0 | "startGyroscope:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.87.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.87.0 | "startGyroscope:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 173201 | The value of 'interval' is too small. It must be >= 50. | 时间间隔必须大于50 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 173202 | sensor disable | 传感器不可用 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 173203 | Device Error: %s | 设备问题 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 173299 | params.interval should be number, but got %s | 参数错误 | 请根据错误信息修改参数类型 |
| 173299 | The value of 'interval' is too small. It must be >= 50. | 参数错误 | 请根据错误信息修改参数类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/tt-start-gyroscope)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  interval?: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  startGyroscope: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callStartGyroscope(options: CapabilityOptions) {
  const result = taroRuntime.startGyroscope({
    ...options,
    success: (value) => {
      console.log('tt.startGyroscope success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.startGyroscope fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.startGyroscope return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
