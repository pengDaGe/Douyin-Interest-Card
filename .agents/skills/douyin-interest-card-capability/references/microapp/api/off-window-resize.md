# tt.offWindowResize

取消监听窗口尺寸变化事件，仅 Android 支持。

## 能力信息

- 调用入口：`tt.offWindowResize`
- 调用形式：同步
- 能力分类：`foundation/size`
- 最低基础库：`1.45.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/size/tt-on-window-resize

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.0.0 | 通过 tt.onWindowResize 注册的监听函数 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/tt-off-window-resize)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  offWindowResize: (listener?: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOffWindowResize(listener?: CapabilityListener) {
  const result = taroRuntime.offWindowResize(listener)
  console.log('tt.offWindowResize called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
