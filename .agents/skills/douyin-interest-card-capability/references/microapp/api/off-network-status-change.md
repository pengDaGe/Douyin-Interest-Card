# tt.offNetworkStatusChange

取消 监听网络状态变化 。​

## 能力信息

- 调用入口：`tt.offNetworkStatusChange`
- 调用形式：同步
- 能力分类：`device/network-state`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/network-state/off-network-status-change

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.0.0 | 网络状态变化的事件回调获取到 Wi-Fi 列表数据事件的回调​ |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/tt-off-network-status-change)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  offNetworkStatusChange: (listener?: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOffNetworkStatusChange(listener?: CapabilityListener) {
  const result = taroRuntime.offNetworkStatusChange(listener)
  console.log('tt.offNetworkStatusChange called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
