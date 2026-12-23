# tt.offAccelerometerChange

取消 监听加速度数据 。

## 能力信息

- 调用入口：`tt.offAccelerometerChange`
- 调用形式：同步
- 能力分类：`device/jerkmeter`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/jerkmeter/tt-off-accelerometer-change

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.0.0 | 加速度数据的事件回调 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/irg9Sj2C)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  offAccelerometerChange: (listener?: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOffAccelerometerChange(listener?: CapabilityListener) {
  const result = taroRuntime.offAccelerometerChange(listener)
  console.log('tt.offAccelerometerChange called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
