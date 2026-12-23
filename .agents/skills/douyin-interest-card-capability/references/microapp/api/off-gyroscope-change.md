# tt.offGyroscopeChange

移除陀螺仪监听，但不会停止获取陀螺仪数据即 stopGyroscope。

## 能力信息

- 调用入口：`tt.offGyroscopeChange`
- 调用形式：同步
- 能力分类：`device/gyroscope`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/gyroscope/tt-off-gyroscope-change

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 2.87.0 | 当未传入时，取消所有监听事件。当传入具体callback时，会取消对应监听事件。​ |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/gyroscope/tt-off-gyroscope-change&prevLink=%E6%AD%A4%E5%A4%84%E8%B4%B4%E9%93%BE%E6%8E%A5)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  offGyroscopeChange: (listener?: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOffGyroscopeChange(listener?: CapabilityListener) {
  const result = taroRuntime.offGyroscopeChange(listener)
  console.log('tt.offGyroscopeChange called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
