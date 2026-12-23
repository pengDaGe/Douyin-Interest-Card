# tt.onAppHide

监听小程序切后台事件，该事件回调参数与 App.onHide 一致。

## 能力信息

- 调用入口：`tt.onAppHide`
- 调用形式：同步
- 能力分类：`foundation/event`
- 最低基础库：`1.46.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/event/tt-on-app-hide

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.46.0 | 小程序切后台事件的回调函数 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.39&entry=pages/API/tt-on-app-hide&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onAppHide: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnAppHide(listener: CapabilityListener) {
  const result = taroRuntime.onAppHide(listener)
  console.log('tt.onAppHide called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
