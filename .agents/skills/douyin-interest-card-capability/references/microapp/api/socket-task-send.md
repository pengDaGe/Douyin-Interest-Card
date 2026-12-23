# tt.SocketTask.send

WebSocket 发送给服务端数据的方法。

## 能力信息

- 调用入口：`tt.SocketTask.send`
- 调用形式：异步
- 能力分类：`network/web-socket/socket-task`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/web-socket/socket-task/socket-task-send

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `data` | string \| arraybuffer | 是 | - | 1.0.0 | 数据内容，string / arraybuffer类型 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "SocketTask.send:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "SocketTask.send:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 123605 | SocketTask.send:fail socket does not exist | 未open socket时，send/close 操作socket | 请确定socket是否open |
| 123694 | SocketTask.send:fail app in background,SocketTask.close:fail app in background | 在后台调用 | - |
| 123606 | SocketTask.send:fail socket is not open | 未open socket时，send/close 操作socket | 请确定socket是否open |
| 123603 | SocketTask.send:fail send fail:operation fail | 内部异常，兜底处理 | - |
| 123699 | SocketTask.send:fail params data is required,SocketTask.close:fail params.code should be number or undefined | 参数校验 | 请检查参数类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/socket-task&codes_select=ttml,ttss,js)

先通过 `Taro.connectSocket(...) 返回的任务` 取得 `SocketTask` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  data: string | ArrayBuffer
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type SocketTaskInstance = {
  send: (options: CapabilityOptions) => unknown
}

export function callSocketTaskSend(
  instance: SocketTaskInstance,
  options: CapabilityOptions,
) {
  const result = instance.send({
    ...options,
    success: (value) => {
      console.log('tt.SocketTask.send success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.SocketTask.send fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.SocketTask.send return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
