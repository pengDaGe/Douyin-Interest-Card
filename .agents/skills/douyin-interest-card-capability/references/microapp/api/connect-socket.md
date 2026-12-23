# tt.connectSocket

创建一个 WebSocket 连接实例，并通过返回的 socketTask 操作该连接。网络相关的 API 在使用前需要配置域名白名单。请参考 网络请求 。

## 能力信息

- 调用入口：`tt.connectSocket`
- 调用形式：异步
- 能力分类：`network/web-socket`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/web-socket/tt-connect-socket

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `url` | string | 是 | - | 1.0.0 | Socket 连接地址 |
| `header` | object | 否 | - | 1.0.0 | HTTP Header |
| `protocols` | array | 否 | null | 1.0.0 | 子协议数组 |

## 返回值

返回 `SocketTask` 实例。实例属性和方法见下方说明。

## 返回实例：`SocketTask`

### 只读属性

| 属性 | 类型 | 默认值 | 必填 | 最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `readyState` | number \| undefined | - | - | 1.0.0 | 表示 Socket 连接状态 code; 若由于参数错误导致未创建连接, 则为 undefined；可选值：CONNECTING=0, OPEN=1, CLOSING=2, CLOSED=3 |

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `close` | 关闭 WebSocket 连接 | 1.0.0 | [原子能力说明](socket-task-close.md) |
| `offClose` | SocketTask.offClose | unknown | - |
| `offError` | SocketTask.offError | unknown | - |
| `offMessage` | SocketTask.offMessage | unknown | - |
| `offOpen` | SocketTask.offOpen | unknown | - |
| `onClose` | 监听 WebSocket 与服务器的连接断开的事件 | 1.0.0 | [原子能力说明](socket-task-on-close.md) |
| `onError` | 监听 WebSocket 发生错误的事件 | 1.0.0 | [原子能力说明](socket-task-on-error.md) |
| `onMessage` | 监听 WebSocket 接收到服务器发送信息的事件 | 1.0.0 | [原子能力说明](socket-task-on-message.md) |
| `onOpen` | 监听 WebSocket 连接服务器成功的事件 | 1.0.0 | [原子能力说明](socket-task-on-open.md) |
| `send` | 通过 WebSocket 连接发送数据 | 1.0.0 | [原子能力说明](socket-task-send.md) |

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.socketTaskId` | number | 未标注 | - | 1.0.0 | 当前创建的 sockTask 的序号 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "connectSocket:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "connectSocket:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 123594 | connectSocket:fail app in background | 后台时调用导致 | 避免在后台时调用 |
| 123501 | connectSocket:fail url not in domain list | 不在白名单域名 | 请在控制台配置 |
| 123503 | connectSocket:fail can only open 5 socket | socket数量限制 5个以内 | socket 数量管理 |
| 123599 | connectSocket:fail params.url should match pattern | 参数校验未通过 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/tt-connect-socket&codes_select=ttml,ttss,js)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  url: string
  header?: Record<string, unknown>
  protocols?: unknown[]
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  connectSocket: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callConnectSocket(options: CapabilityOptions) {
  const result = taroRuntime.connectSocket({
    ...options,
    success: (value) => {
      console.log('tt.connectSocket success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.connectSocket fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.connectSocket return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
