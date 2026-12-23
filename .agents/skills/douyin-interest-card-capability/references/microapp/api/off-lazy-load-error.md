# tt.offLazyLoadError

移除小程序异步组件加载失败事件的监听函数

## 能力信息

- 调用入口：`tt.offLazyLoadError`
- 调用形式：同步
- 能力分类：`foundation/event`
- 最低基础库：`2.86.1`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/event/tt-off-lazy-load-error

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 2.86.1 | 通过 tt.onLazyLoadError 注册的分包监听函数，如果不传，移除所有监听器 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/foundation/event/tt-off-lazy-load-error&prevLink=https://developer.open-douyin.com/ide/minicode/D5KSnQe)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  offLazyLoadError: (listener?: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOffLazyLoadError(listener?: CapabilityListener) {
  const result = taroRuntime.offLazyLoadError(listener)
  console.log('tt.offLazyLoadError called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
