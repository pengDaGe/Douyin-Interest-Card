# tt.SocketTask.onClose

监听 WebSocket 与服务器连接断开的事件。

## 能力信息

- 调用入口：`tt.SocketTask.onClose`
- 调用形式：同步
- 能力分类：`network/web-socket/socket-task`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/web-socket/socket-task/socket-task-on-close

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.0.0 | 连接断开的事件回调 |
| `callback.params` | object | 是 | - | 1.0.0 | 无 |
| `callback.params.protocolType` | string | 是 | - | 1.0.0 | 使用的网络传输层协议 |
| `callback.params.socketType` | string | 是 | - | 1.0.0 | websocket 类型 |
| `callback.params.errMsg` | string | 是 | - | 1.0.0 | 错误信息 |
| `callback.params.reason` | string | 是 | - | 1.0.0 | 关闭原因 |
| `callback.params.code` | string | 是 | - | 1.0.0 | 关闭 code |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 123605 | SocketTask.onClose:fail socket does not exist | 未open socket时，send/close 操作socket | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/socket-task-on-close&codes_select=ttml,ttss,js)

先通过 `Taro.connectSocket(...) 返回的任务` 取得 `SocketTask` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type SocketTaskInstance = { onClose: (listener: CapabilityListener) => unknown }

export function callSocketTaskOnClose(
  instance: SocketTaskInstance,
  listener: CapabilityListener,
) {
  const result = instance.onClose(listener)
  console.log('tt.SocketTask.onClose called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
