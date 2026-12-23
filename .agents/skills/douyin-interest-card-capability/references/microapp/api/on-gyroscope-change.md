# tt.onGyroscopeChange

监听陀螺仪数据变化，数据变化及回调函数被调用的频率取决于启动陀螺仪实例时传入的参数，该方法为同步方法。

## 能力信息

- 调用入口：`tt.onGyroscopeChange`
- 调用形式：同步
- 能力分类：`device/gyroscope`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/gyroscope/tt-on-gyroscope-change

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | function | 2.87.0 | 陀螺仪数据变化事件的回调函数，回调频率由开发者决定。 |
| `callback.args_0` | object | 是 | - | 2.87.0 | 无 |
| `callback.args_0.x` | number | 是 | - | 2.87.0 | x 轴的角速度。 |
| `callback.args_0.y` | number | 是 | - | 2.87.0 | y 轴的角速度。 |
| `callback.args_0.z` | number | 是 | - | 2.87.0 | z 轴的角速度。 |
| `callback.args_0.roll` | number | 是 | - | 2.87.0 | 姿态角值，围绕 Z 轴旋转，也叫翻滚角。 |
| `callback.args_0.pitch` | number | 是 | - | 2.87.0 | 姿态角值，围绕 X 轴旋转，也叫做俯仰角。 |
| `callback.args_0.yaw` | number | 是 | - | 2.87.0 | 姿态角值，围绕 Y 轴旋转，也叫偏航角。 |
| `callback.args_0.t` | number | 是 | - | 2.87.0 | 从设备启动到现在经过的时间戳，单位是 ms。 |
| `callback.args_0.result` | number | 是 | - | 2.87.0 | 数据是否有效的标示，但值为-1 时表示当前值无效。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&&entry=pages/API/tt-start-gyroscope)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onGyroscopeChange: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnGyroscopeChange(listener: CapabilityListener) {
  const result = taroRuntime.onGyroscopeChange(listener)
  console.log('tt.onGyroscopeChange called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
