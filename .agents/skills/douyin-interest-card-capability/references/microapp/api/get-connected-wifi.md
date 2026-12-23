# tt.getConnectedWifi

获取设备当前所连的 WiFi 信息。

## 能力信息

- 调用入口：`tt.getConnectedWifi`
- 调用形式：异步
- 能力分类：`device/wi-fi`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/wi-fi/tt-get-connected-wifi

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
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "getConnectedWifi:ok" |
| `res.SSID` | string | 未标注 | - | 1.0.0 | Wi-Fi 的 SSID |
| `res.BSSID` | string | 未标注 | - | 1.0.0 | Wi-Fi 的 BSSID |
| `res.secure` | boolean | 未标注 | - | 1.0.0 | Wi-Fi 是否安全（iOS 由于系统原因暂不支持） |
| `res.signalStrength` | number | 未标注 | - | 1.0.0 | Wi-Fi 信号强度（iOS 由于系统原因暂不支持） |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "getConnectedWifi:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 110001 | wifi not turned on | 未打开 wifi | 请提示用户打开 Wifi |
| 110002 | invalid SSID | 获取的 Wifi 网络名称不合法 | 设备原因无法正确获取 Wifi 网络信息 |
| 110003 | have no location auth | 没有定位权限 | 请提示用户打开定位权限 |
| 110079 | api scope is not declared in the privacy agreement | 开发者平台控制台没有配置隐私协议对应能力，请参考https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/open-capacity/basic-capacities/privacy-agreement | 请检查隐私协议配置是否正确 |
| 110080 | privacy permission is not authorized | 隐私协议授权拒绝 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 110089 | system auth deny | 用户拒绝系统地理位置授权 | 需要引导用户打开系统的权限 |
| 110090 | auth deny | 用户拒绝应用地理位置授权 | 需要引导用户打开抖音内小程序的授权 |
| 110091 | no api callback | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/wi-fi/tt-get-connected-wifi&prevLink=https://developer.open-douyin.com/ide/minicode/JmXB1Bt)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getConnectedWifi: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetConnectedWifi(options: CapabilityOptions) {
  const result = taroRuntime.getConnectedWifi({
    ...options,
    success: (value) => {
      console.log('tt.getConnectedWifi success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getConnectedWifi fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getConnectedWifi return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
