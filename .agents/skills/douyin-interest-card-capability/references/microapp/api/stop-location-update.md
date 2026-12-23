# tt.stopLocationUpdate

停止接收位置更新。

## 能力信息

- 调用入口：`tt.stopLocationUpdate`
- 调用形式：异步
- 能力分类：`location`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/location/tt-stop-location-update

## 使用前检查

- 使用限制：开发者工具暂不支持此能力，请用真机扫码调试。

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.48.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.48.0 | "stopLocationUpdate:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.48.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.48.0 | "stopLocationUpdate:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 112901 | startLocationUpdate:fail the app does not apply for high-precision location permission | 没有高精度权限 | 小程序没有高精度权限，满足申请条件后，开发者登录控制台，在小程序应用中筛选“能力-用户数据能力-设备数据”，申请获取高精度地理位置能力 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-stop-location-update)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  stopLocationUpdate: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callStopLocationUpdate(options: CapabilityOptions) {
  const result = taroRuntime.stopLocationUpdate({
    ...options,
    success: (value) => {
      console.log('tt.stopLocationUpdate success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.stopLocationUpdate fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.stopLocationUpdate return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
