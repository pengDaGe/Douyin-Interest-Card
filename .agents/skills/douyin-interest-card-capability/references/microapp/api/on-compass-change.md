# tt.onCompassChange

监听罗盘数据变化。罗盘数据会在用户手机发生“朝向变化/加速前进&后退/摇一摇”等手势时触发变化。

## 能力信息

- 调用入口：`tt.onCompassChange`
- 调用形式：同步
- 能力分类：`device/compass`
- 最低基础库：`1.2.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/compass/tt-on-compass-change

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.2.0 | 罗盘数据变化的回调函数 |
| `callback.params` | object | 否 | - | 1.2.0 | 回调函数参数 |
| `callback.params.direction` | number | 否 | - | 1.2.0 | 面对的方向度数(从朝南方向开始，顺时针转的角度) |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/compass/tt-on-compass-change/&prevLink=https://developer.open-douyin.com/ide/minicode/JmXpggF)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onCompassChange: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnCompassChange(listener: CapabilityListener) {
  const result = taroRuntime.onCompassChange(listener)
  console.log('tt.onCompassChange called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
