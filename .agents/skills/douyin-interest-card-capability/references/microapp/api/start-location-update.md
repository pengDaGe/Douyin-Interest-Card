# tt.startLocationUpdate

开始接收位置更新。调用此 API 需要申请高精度权限，具体信息见 高精度定位运营规范 ，该能力需申请权限使用，满足申请条件后，开发者登录 控制台 ，在小程序应用中筛选“ 能力-用户数据能力-设备数据 ”，申请 获取高精度地理位置 能力，能力使用规范详情查看 高精度定位能力开通及使用规范 ；

## 能力信息

- 调用入口：`tt.startLocationUpdate`
- 调用形式：异步
- 能力分类：`location`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/location/tt-start-location-update

## 使用前检查

- 使用限制：开发者工具暂不支持此能力，请用真机扫码调试。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `type` | enum | 否 | gcj02 | 2.48.0 | 指定坐标系类型，可以是 wgs84 或 gcj02 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.48.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.48.0 | "startLocationUpdate:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.48.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.48.0 | "startLocationUpdate:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 112802 | startLocationUpdate:fail locationUpdate has started | 不能重复调用 startLocationUpdate | 不能重复调用 startLocationUpdate |
| 112889 | startLocationUpdate:fail system auth deny | 用户拒绝授权系统权限 | 用户未授予系统权限，请引导用户按需授权 |
| 112801 | startLocationUpdate:fail the app does not apply for high-precision location permission | 没有高精度权限 | 小程序没有高精度权限，满足申请条件后，开发者登录控制台，在小程序应用中筛选“能力-用户数据能力-设备数据”，申请获取高精度地理位置能力 |
| 112890 | startLocationUpdate:fail auth deny | 拒绝授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-start-location-update)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  type?: "wgs84" | "gcj02"
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  startLocationUpdate: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callStartLocationUpdate(options: CapabilityOptions) {
  const result = taroRuntime.startLocationUpdate({
    ...options,
    success: (value) => {
      console.log('tt.startLocationUpdate success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.startLocationUpdate fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.startLocationUpdate return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
