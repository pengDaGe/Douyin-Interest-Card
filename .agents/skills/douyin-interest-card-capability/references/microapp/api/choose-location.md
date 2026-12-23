# tt.chooseLocation

打开地图选择位置。

## 能力信息

- 调用入口：`tt.chooseLocation`
- 调用形式：异步
- 能力分类：`location`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/location/tt-choose-location

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `latitude` | number | 否 | - | 1.83.0 | 目标地纬度 |
| `longitude` | number | 否 | - | 1.83.0 | 目标地经度 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.83.0 | object 类型，属性如下： |
| `res.latitude` | number | 未标注 | - | 1.83.0 | 纬度，范围为 -90 ~ 90，正数表示北，负数表示南。使用 gcj02 国测局坐标系。 |
| `res.longitude` | number | 未标注 | - | 1.83.0 | 经度，范围为 -180 ~ 180，正数表示东，负数表示西。使用 gcj02 国测局坐标系。 |
| `res.name` | string | 未标注 | - | 1.83.0 | 位置名称，非必传字段 |
| `res.address` | string | 未标注 | - | 1.83.0 | 带省市区信息的详细地址，<br>示例1：北京市海淀区中关村街道<br>示例2：浙江省杭州市余杭区五常街道 |
| `res.errMsg` | string | 未标注 | - | 1.83.0 | "chooseLocation:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.83.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.83.0 | "chooseLocation:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 104095 | chooseLocation:fail cancel | 用户取消 | 用户取消，不需要特殊处理 |
| 104089 | chooseLocation:fail system auth deny | 用户拒绝授权系统权限 | 用户未授予系统权限，请引导用户按需授权 |
| 104090 | chooseLocation:fail auth deny | 拒绝授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 104083 | chooseLocation:fail platform auth deny | 开发者错误，没有申请appid的权限 | 请查看能力对应文档，申请对应的能力白名单 |
| 104091 | chooseLocation:fail Internal error: no api callback | api无回调 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 104079 | chooseLocation:fail api scope is not declared in the privacy agreement | 隐私能力不在申请的 scope 内 | 检查隐私协议 |
| 104080 | chooseLocation:fail privacy permission is not authorized | 隐私协议未授权 | 用户未授权隐私协议，请引导用户按需授权 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.86&entry=pages/API/tt-choose-location&codes_select=ttml,ttss,js&sdk_version=1.0.0.54)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  latitude?: number
  longitude?: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  chooseLocation: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callChooseLocation(options: CapabilityOptions) {
  const result = taroRuntime.chooseLocation({
    ...options,
    success: (value) => {
      console.log('tt.chooseLocation success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.chooseLocation fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.chooseLocation return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
