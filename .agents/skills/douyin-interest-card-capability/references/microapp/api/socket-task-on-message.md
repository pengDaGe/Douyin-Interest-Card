# tt.SocketTask.onMessage

监听 WebSocket 接收到服务器发送信息的事件。

## 能力信息

- 调用入口：`tt.SocketTask.onMessage`
- 调用形式：同步
- 能力分类：`network/web-socket/socket-task`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/web-socket/socket-task/socket-task-on-message

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.0.0 | 接收到服务器发送信息的事件回调 |
| `callback.params` | object | 是 | - | 1.0.0 | 无 |
| `callback.params.protocolType` | string | 是 | - | 1.0.0 | websocket 使用的协议 |
| `callback.params.data` | string | 是 | - | 1.0.0 | 接收到的服务器消息，类型为 string \| arraybuffer |
| `callback.params.socketType` | enum | 是 | - | 1.0.0 | websocket 类型，"ttnet" \| "tradition" |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 123605 | SocketTask.onMessage:fail socket does not exist | 未open socket时，send/close 操作socket | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/socket-task-on-message&codes_select=ttml,ttss,js)

先通过 `Taro.connectSocket(...) 返回的任务` 取得 `SocketTask` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type SocketTaskInstance = { onMessage: (listener: CapabilityListener) => unknown }

export function callSocketTaskOnMessage(
  instance: SocketTaskInstance,
  listener: CapabilityListener,
) {
  const result = instance.onMessage(listener)
  console.log('tt.SocketTask.onMessage called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
