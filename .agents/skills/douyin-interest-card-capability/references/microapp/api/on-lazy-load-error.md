# tt.onLazyLoadError

监听小程序异步组件加载失败事件

## 能力信息

- 调用入口：`tt.onLazyLoadError`
- 调用形式：同步
- 能力分类：`foundation/event`
- 最低基础库：`2.86.1`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/event/tt-on-lazy-load-error

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 2.86.1 | 小程序异步组件加载失败事件的监听函数​ |
| `callback.args_0` | object | 是 | - | 2.86.1 | 无 |
| `callback.args_0.type` | string | 是 | - | 2.86.1 | 'subpackage' 失败类型 |
| `callback.args_0.subpackage` | array | 是 | - | 2.86.1 | 异步组件所属的分包 |
| `callback.args_0.errMsg` | string | 是 | - | 2.86.1 | 详细信息 |
| `timeLimit` | number | 否 | 5000 | 2.86.1 | 分包下载超时时间，设置后，若下载时间超出指定时长则触发监听回调，单位 ms |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/foundation/event/tt-on-lazy-load-error&prevLink=https://developer.open-douyin.com/ide/minicode/D5wabTG)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onLazyLoadError: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnLazyLoadError(listener: CapabilityListener) {
  const result = taroRuntime.onLazyLoadError(listener)
  console.log('tt.onLazyLoadError called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
