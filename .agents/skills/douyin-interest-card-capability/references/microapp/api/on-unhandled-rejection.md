# tt.onUnhandledRejection

监听未处理的 Promise 拒绝事件。该事件与 App.onUnhandledRejection 的回调时机与参数一致。​

## 能力信息

- 调用入口：`tt.onUnhandledRejection`
- 调用形式：同步
- 能力分类：`foundation/event`
- 最低基础库：`2.41.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/event/tt-on-unhandled-rejection

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 2.41.0 | 监听未处理的 Promise 拒绝事件的回调函数 |
| `callback.args_0` | object | 是 | - | 2.41.0 | ​回调函数参数 |
| `callback.args_0.reason` | string | 是 | - | 2.41.0 | 拒绝原因，一般是一个 Error 对象 |
| `callback.args_0.promise` | Promise | 否 | - | 2.41.0 | 被拒绝的 Promise 对象​ |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/foundation/event/tt-on-unhandled-rejection&prevLink=https://developer.open-douyin.com/ide/minicode/8T9cgeT)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onUnhandledRejection: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnUnhandledRejection(listener: CapabilityListener) {
  const result = taroRuntime.onUnhandledRejection(listener)
  console.log('tt.onUnhandledRejection called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
