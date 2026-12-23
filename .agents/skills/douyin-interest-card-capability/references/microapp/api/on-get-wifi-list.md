# tt.onGetWifiList

使用 获取 wifi 列表 后通过该回调监听获取到 Wi-Fi 列表数据。

## 能力信息

- 调用入口：`tt.onGetWifiList`
- 调用形式：同步
- 能力分类：`device/network-state`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/network-state/tt-on-get-wifi-list

## 使用前检查

- 使用限制：iOS 不支持该 API；

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.49.0 | 获取到 Wi-Fi 列表数据事件的回调 |
| `callback.wifiList` | array | 是 | - | 1.49.0 | Wi-Fi 列表数据 |
| `callback.wifiList.SSID` | string | 是 | - | 1.49.0 | Wi-Fi 的 SSID |
| `callback.wifiList.BSSID` | string | 是 | - | 1.49.0 | Wi-Fi 的 BSSID |
| `callback.wifiList.secure` | number | 是 | - | 1.49.0 | Wi-Fi 是否安全（iOS 由于系统原因暂不支持） |
| `callback.wifiList.signalStrength` | number | 是 | - | 1.49.0 | Wi-Fi 信号强度（iOS 由于系统原因暂不支持） |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.147&codes_select=js,ttml,ttss&entry=pages/API/tt-get-wifi-list)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onGetWifiList: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnGetWifiList(listener: CapabilityListener) {
  const result = taroRuntime.onGetWifiList(listener)
  console.log('tt.onGetWifiList called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
