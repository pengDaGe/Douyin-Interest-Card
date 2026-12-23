# tt.onWindowResize

监听窗口尺寸变化事件，仅 Andriod 支持。

## 能力信息

- 调用入口：`tt.onWindowResize`
- 调用形式：同步
- 能力分类：`foundation/size`
- 最低基础库：`1.45.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/size/tt-on-window-resize

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.45.0 | 窗口尺寸变化事件的回调函数 |
| `callback.param` | object | 是 | - | 1.45.0 | 无 |
| `callback.param.size` | object | 是 | - | 1.45.0 | 窗口变化后的尺寸，包括 windowWidth 和 windowHeight |
| `callback.param.size.windowWidth` | number | 是 | - | 1.45.0 | 窗口变化后的宽度 |
| `callback.param.size.windowHeight` | number | 是 | - | 1.45.0 | 窗口变化后的高度 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/iJLhAgsr)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onWindowResize: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnWindowResize(listener: CapabilityListener) {
  const result = taroRuntime.onWindowResize(listener)
  console.log('tt.onWindowResize called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
