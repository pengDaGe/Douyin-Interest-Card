# tt.offGetWifiList

取消监听 获取到 Wi-Fi 列表数据事件 。

## 能力信息

- 调用入口：`tt.offGetWifiList`
- 调用形式：同步
- 能力分类：`device/network-state`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/network-state/offGetWifiList

## 使用前检查

- 使用限制：iOS 不支持该 API。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.49.0 | 获取到 Wi-Fi 列表数据事件的回调 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/network-state/offGetWifiList&prevLink=)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  offGetWifiList: (listener?: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOffGetWifiList(listener?: CapabilityListener) {
  const result = taroRuntime.offGetWifiList(listener)
  console.log('tt.offGetWifiList called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
