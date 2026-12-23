# tt.openLocation

使用内置地图查看位置。
自2024年4月23日起，该API仅针对满足服务类目条件的小程序开放申请。满足申请条件后，开发者登录 控制台 ，在小程序应用中筛选“ 能力-用户数据能力-设备数据 ”，申请 打开地理位置 能力权限，详情见 一次性地理位置能力开通及使用规范

## 能力信息

- 调用入口：`tt.openLocation`
- 调用形式：异步
- 能力分类：`location`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/location/tt-open-location

## 使用前检查

- 使用限制：该 API 需要用户授权方可调用，详细信息可参考 用户授权 ；

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `name` | string | 否 | - | 1.0.0 | 位置名 |
| `address` | string | 否 | - | 1.0.0 | 地址的详细说明 |
| `scale` | number | 否 | 18 | 1.0.0 | 缩放比例，范围 5 ~ 18 |
| `longitude` | number | 是 | - | 1.0.0 | 经度，范围为 -180 ~ 180，正数表示东，负数表示西 |
| `latitude` | number | 是 | - | 1.0.0 | 纬度，范围为 -90 ~ 90，正数表示北，负数表示南 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "openLocation:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "openLocation:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 114990 | openLocation:fail auth deny | 用户拒绝授权小程序权限 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 114989 | openLocation:fail system auth deny | 用户拒绝授权系统权限 | 用户未授予系统权限，请引导用户按需授权 |
| 114999 | openLocation:fail invalid latitude | 入参不对 | 检查经纬度入参 |
| 114999 | invalid longitude | 入参不对 | 检查经纬度入参 |
| 114983 | openLocation:fail platform auth deny | 该小程序没有调用此 API 的白名单 | 请查看能力对应文档，申请对应的能力白名单 |
| 114979 | openLocation:fail api scope is not declared in the privacy agreement | 隐私能力不在申请的 scope 内 | 检查隐私协议 |
| 114980 | openLocation:fail privacy permission is not authorized | 隐私协议未授权 | 用户未授权隐私协议，请引导用户按需授权 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.86&entry=pages/API/tt-open-location&codes_select=ttml,ttss,js&sdk_version=1.0.0.54)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  name?: string
  address?: string
  scale?: number
  longitude: number
  latitude: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  openLocation: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenLocation(options: CapabilityOptions) {
  const result = taroRuntime.openLocation({
    ...options,
    success: (value) => {
      console.log('tt.openLocation success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.openLocation fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.openLocation return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
