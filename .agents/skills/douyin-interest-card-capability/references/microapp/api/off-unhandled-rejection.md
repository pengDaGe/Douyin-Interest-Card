# tt.offUnhandledRejection

取消监听未处理的 Promise 拒绝事件。

## 能力信息

- 调用入口：`tt.offUnhandledRejection`
- 调用形式：同步
- 能力分类：`foundation/event`
- 最低基础库：`2.41.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/event/tt-off-unhandled-rejection

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 2.41.0 | 监听未处理的 Promise 拒绝事件的回调函数 |
| `callback.args_0` | object | 是 | - | 2.41.0 | 无 |
| `callback.args_0.reason` | string | 是 | - | 2.41.0 | 拒绝原因 |
| `callback.args_0.promise` | Promise | 否 | - | 2.41.0 | 被拒绝的 Promise 对象 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.157&codes_select=js,ttml,ttss&entry=pages/API/tt-off-unhandled-rejection)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  offUnhandledRejection: (listener?: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOffUnhandledRejection(listener?: CapabilityListener) {
  const result = taroRuntime.offUnhandledRejection(listener)
  console.log('tt.offUnhandledRejection called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
