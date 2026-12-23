# tt.offUserScreenRecord

取消监听用户主动录屏事件，卸载通过 tt.onUserScreenRecord 注册的录屏事件监听函数， 该 API 仅支持在 iOS 上调用。

## 能力信息

- 调用入口：`tt.offUserScreenRecord`
- 调用形式：同步
- 能力分类：`device/screen`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/screen/tt-off-user-screen-record

## 使用前检查

- 使用限制：offUserScreenRecord 只支持 iOS 系统，Android 系统可以使用 disableUserScreenRecord 和 enableUserScreenRecord 来实现禁止录屏；
offUserScreenRecord 只支持 iOS 11 及以上版本。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 2.7.0 | 通过 tt.onUserScreenRecord 注册的回调函数，如果不传，卸载所有的监听器。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 114599 | inputs[0] should be function or undefined, but got xxx | 参数错误 | 请根据错误信息修改参数类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.157&codes_select=js,ttml,ttss&entry=pages/API/tt-off-user-screen-record)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  offUserScreenRecord: (listener?: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOffUserScreenRecord(listener?: CapabilityListener) {
  const result = taroRuntime.offUserScreenRecord(listener)
  console.log('tt.offUserScreenRecord called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
