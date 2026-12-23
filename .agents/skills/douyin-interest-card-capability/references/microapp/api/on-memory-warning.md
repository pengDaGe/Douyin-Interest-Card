# tt.onMemoryWarning

监听内存不足的告警事件。当手机内存占用过高时,触发回调函数。该事件不会杀掉小程序,建议开发者可以在接受到告警后释放不必要的资源。 Android 下有告警等级划分。

## 能力信息

- 调用入口：`tt.onMemoryWarning`
- 调用形式：同步
- 能力分类：`device/performance`
- 最低基础库：`1.28.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/performance/tt-on-memory-warning

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | - | 回调函数 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 999993 | /s | %s 代表占位符。 | 兜底，正常不报错 |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onMemoryWarning: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnMemoryWarning(listener: CapabilityListener) {
  const result = taroRuntime.onMemoryWarning(listener)
  console.log('tt.onMemoryWarning called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
