# tt.onUserCaptureScreen

监听用户主动截屏事件，用户使用系统截屏按键截屏时触发此事件，只能添加一个监听器。

## 能力信息

- 调用入口：`tt.onUserCaptureScreen`
- 调用形式：同步
- 能力分类：`device/screen`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/screen/tt-on-user-capture-screen

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.28.0 | 监听截屏事件的回调函数 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 103489 | system auth deny | 用户拒绝授权系统存储权限 | 用户未授予系统权限，请引导用户按需授权 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/screen/tt-on-user-capture-screen/&prevLink=https://developer.open-douyin.com/ide/minicode/JmXwBke)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onUserCaptureScreen: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnUserCaptureScreen(listener: CapabilityListener) {
  const result = taroRuntime.onUserCaptureScreen(listener)
  console.log('tt.onUserCaptureScreen called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
