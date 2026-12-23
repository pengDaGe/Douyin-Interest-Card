# tt.onNetworkStatusChange

监听网络状态变化。

## 能力信息

- 调用入口：`tt.onNetworkStatusChange`
- 调用形式：同步
- 能力分类：`device/network-state`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/network-state/tt-on-network-status-change

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.0.0 | 网络状态变化的事件回调 |
| `callback.args_0` | object | 是 | - | 1.0.0 | 无 |
| `callback.args_0.networkType` | enum | 否 | - | 1.0.0 | 网络类型 |
| `callback.args_0.isConnected` | boolean | 否 | - | 1.0.0 | 当前是否有网络连接 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/network-state/tt-on-network-status-change/&prevLink=https://developer.open-douyin.com/ide/minicode/Jm4d4MV)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onNetworkStatusChange: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnNetworkStatusChange(listener: CapabilityListener) {
  const result = taroRuntime.onNetworkStatusChange(listener)
  console.log('tt.onNetworkStatusChange called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
