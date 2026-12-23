# tt.SocketTask.onOpen

监听 WebSocket 连接服务器成功的事件。表示 WebSocket 的状态变成 open，可以发送数据给服务器。

## 能力信息

- 调用入口：`tt.SocketTask.onOpen`
- 调用形式：同步
- 能力分类：`network/web-socket/socket-task`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/web-socket/socket-task/socket-task-on-open

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.0.0 | 连接成功的事件回调 |
| `callback.params` | object | 是 | - | 1.0.0 | 无 |
| `callback.params.header` | object | 是 | - | 1.0.0 | 连接服务器返回的 Response Header |
| `callback.params.protocolType` | string | 是 | - | 1.0.0 | 使用的网络传输层协议 |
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

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/socket-task-on-open&codes_select=ttml,ttss,js)

先通过 `Taro.connectSocket(...) 返回的任务` 取得 `SocketTask` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type SocketTaskInstance = { onOpen: (listener: CapabilityListener) => unknown }

export function callSocketTaskOnOpen(
  instance: SocketTaskInstance,
  listener: CapabilityListener,
) {
  const result = instance.onOpen(listener)
  console.log('tt.SocketTask.onOpen called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
