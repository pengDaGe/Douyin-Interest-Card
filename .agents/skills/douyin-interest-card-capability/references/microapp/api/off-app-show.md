# tt.offAppShow

取消监听小程序进前台事件。

## 能力信息

- 调用入口：`tt.offAppShow`
- 调用形式：同步
- 能力分类：`foundation/event`
- 最低基础库：`1.46.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/event/tt-off-app-show

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.46.0 | 使用 tt.onAppShow 时传入的回调函数。如果参数为空，则表示取消所有的监听函数。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.39&entry=pages/API/tt-off-app-show&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  offAppShow: (listener?: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOffAppShow(listener?: CapabilityListener) {
  const result = taroRuntime.offAppShow(listener)
  console.log('tt.offAppShow called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
