# tt.onUserScreenRecord

监听用户主动录屏事件，用户使用系统录屏按键录屏时触发此事件，该 API 仅支持在 iOS 上调用。

## 能力信息

- 调用入口：`tt.onUserScreenRecord`
- 调用形式：同步
- 能力分类：`device/screen`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/screen/tt-on-user-screen-record

## 使用前检查

- 使用限制：onUserScreenRecord 只支持 iOS 系统，Android 系统可以使用 disableUserScreenRecord 和 enableUserScreenRecord 来实现禁止录屏；
onUserScreenRecord 只支持 iOS 11 及以上版本。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 2.7.0 | 获取到录屏事件的回调函数 |
| `callback.params` | object | 是 | - | 2.7.0 | 回调参数 |
| `callback.params.state` | string | 是 | - | 2.7.0 | state 为 start，表示开始录屏。state 为 end，表示停止录屏 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/screen/tt-on-user-screen-record/&prevLink=https://developer.open-douyin.com/ide/minicode/eh8g6C8)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onUserScreenRecord: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnUserScreenRecord(listener: CapabilityListener) {
  const result = taroRuntime.onUserScreenRecord(listener)
  console.log('tt.onUserScreenRecord called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
