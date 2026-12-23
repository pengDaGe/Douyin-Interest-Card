# tt.onAppLaunch

监听小程序启动事件。该事件与 App.onLaunch 的回调时机与参数一致。

## 能力信息

- 调用入口：`tt.onAppLaunch`
- 调用形式：同步
- 能力分类：`foundation/event`
- 最低基础库：`2.8.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/event/on-app-launch

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 2.8.0 | 启动事件的回调函数 |
| `callback.args_0` | object | 是 | - | 2.8.0 | 回调函数参数 |
| `callback.args_0.query` | object | 否 | - | 2.8.0 | 小程序启动参数 |
| `callback.args_0.path` | string | 否 | - | 2.8.0 | 小程序启动页面路径 |
| `callback.args_0.scene` | string | 否 | - | 2.8.0 | 小程序启动 场景值 |
| `callback.args_0.refererInfo` | object | 是 | - | 2.8.0 | 来源信息，从另一个小程序进入小程序时会有具体信息，否则返回 {} |
| `callback.args_0.showFrom` | enum | 是 | - | 2.8.0 | 唤起小程序的方式，目前取值固定为 10，表示通过 schema 唤起 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/tt-on-app-launch)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onAppLaunch: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnAppLaunch(listener: CapabilityListener) {
  const result = taroRuntime.onAppLaunch(listener)
  console.log('tt.onAppLaunch called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
