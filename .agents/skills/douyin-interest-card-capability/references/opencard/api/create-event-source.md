# tt.createEventSource

小程序流式传输能力，调用后返回一个 EventSource 实例。实例对服务器开启一个持久化的连接，接收 text/event-stream 格式的事件，此连接会一直保持开启直到通过调用实例的 close() 方法关闭。

## 能力信息

- 原生 API：`tt.createEventSource`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.createEventSource`
- 能力分类：`unknown`
- 最低基础库：`3.35.0`
- 是否需要用户授权：`false`
- 能力来源：兴趣卡 OpenCard API 能力清单

## 使用前检查

- 使用限制：IDE 版本 >= 4.3.5

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.createEventSource(...)` 使用当前卡片实例。
- 调用语义：返回任务对象；通过任务对象注册消息、错误和结束回调。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `params` | object | 是 | - | 3.35.0 | 接口入参 |
| `params.header` | object | 否 | - | 3.35.0 | HTTP 请求的 header，详情见下方 header 说明 |
| `params.method` | string | 否 | 'GET' | 3.35.0 | 网络请求方法，支持 'GET' 和 'POST' |
| `params.data` | object \| arraybuffer \| array | 否 | 无 | 3.35.0 | 请求的参数，仅 method 为 'POST' 时支持该参数。 |
| `params.url` | string | 是 | 无 | 3.35.0 | 请求地址 |
| `timeout` | number | 否 | 60000 | 4.7.0 | 超时时间(单位：ms） |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `EventSourceTask` | object | 未标注 | - | 3.35.0 | EventSourceTask |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/event-source/tt-create-event-source)

`eventSourceUrl` 使用业务服务提供的 SSE 地址。

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function EventSourceDemo({ eventSourceUrl }: { eventSourceUrl: string }) {
  useCardTaro((taro) => {
    const task = taro.createEventSource({ url: eventSourceUrl });
    task.onOpen(() => console.log('createEventSource open'));
    task.onMessage((event) => console.log('createEventSource message', event));
    task.onError((error) => console.error('createEventSource fail', error));
    task.onClose(() => console.log('createEventSource close'));
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
