# tt.getWifiList

请求获取 Wi-Fi 列表（对应打开手机 Wi-Fi 配置可以扫描到的 Wi-Fi 列表），需配合 tt.onGetWifiList 使用，在 tt.onGetWifiList 注册的回调中返回 wifiList 数据。

## 能力信息

- 调用入口：`tt.getWifiList`
- 调用形式：异步
- 能力分类：`device/network-state`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/network-state/tt-get-wifi-list

## 使用前检查

- 使用限制：iOS 不支持该 API；

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.49.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.49.0 | "getWifiList:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.49.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.49.0 | "getWifiList:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 119901 | wifi not turned on | 未打开 wifi | 请提示用户打开 Wifi |
| 119902 | gps not turned on | 未打开 gps | 请提示用户打开 gps |
| 119903 | have no location auth | 没有定位权限 | 请提示用户打开定位权限 |
| 119904 | system not support | IOS系统不支持此路径 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 119986 | invoke is too frequent | 调用过于频繁 | 降低调用频率 |
| 119989 | system auth deny | 用户拒绝系统地理位置授权 | 用户未授予系统权限，请引导用户按需授权 |
| 119990 | auth deny | 用户拒绝授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/network-state/tt-get-wifi-list&prevLink=https://developer.open-douyin.com/ide/minicode/Jm4ytKt)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getWifiList: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetWifiList(options: CapabilityOptions) {
  const result = taroRuntime.getWifiList({
    ...options,
    success: (value) => {
      console.log('tt.getWifiList success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getWifiList fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getWifiList return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
