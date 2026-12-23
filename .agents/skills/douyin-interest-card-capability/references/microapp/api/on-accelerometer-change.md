# tt.onAccelerometerChange

监听加速度数据。回调的频率为 5 次 / 秒，暂不支持设置。接口调用后会开始监听，可通过 tt.stopAccelerometer 停止监听。

## 能力信息

- 调用入口：`tt.onAccelerometerChange`
- 调用形式：同步
- 能力分类：`device/jerkmeter`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/jerkmeter/tt-on-accelerometer-change

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.0.0 | 加速度数据的事件回调 |
| `callback.args_0` | object | 是 | - | 1.0.0 | 无 |
| `callback.args_0.x` | number | 是 | - | 1.0.0 | X 轴 |
| `callback.args_0.y` | number | 是 | - | 1.0.0 | Y 轴 |
| `callback.args_0.z` | number | 是 | - | 1.0.0 | Z 轴 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/irg9LoXX)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onAccelerometerChange: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnAccelerometerChange(listener: CapabilityListener) {
  const result = taroRuntime.onAccelerometerChange(listener)
  console.log('tt.onAccelerometerChange called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
