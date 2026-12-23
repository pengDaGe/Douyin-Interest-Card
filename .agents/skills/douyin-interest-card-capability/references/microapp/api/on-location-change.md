# tt.onLocationChange

注册地理位置变化回调。

## 能力信息

- 调用入口：`tt.onLocationChange`
- 调用形式：同步
- 能力分类：`location`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/location/tt-on-location-change

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 2.48.0 | 回调函数 |
| `callback.param` | object | 是 | - | 2.48.0 | 无 |
| `callback.param.latitude` | number | 是 | - | 2.48.0 | 纬度，范围为 -90~90，负数表示南纬。 |
| `callback.param.longitude` | number | 是 | - | 2.48.0 | 经度，范围为 -180~180，负数表示西经。 |
| `callback.param.speed` | number | 是 | - | 2.48.0 | 速度，单位 m/s |
| `callback.param.accuracy` | number | 是 | - | 2.48.0 | 位置的精确度 |
| `callback.param.altitude` | number | 是 | - | 2.48.0 | 高度，单位 m |
| `callback.param.verticalAccuracy` | number | 是 | - | 2.48.0 | 垂直精度，单位 m（Android 无法获取，返回 0） |
| `callback.param.city` | string | 是 | - | 2.48.0 | 定位到的城市信息（iOS 不支持） |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-on-location-change)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onLocationChange: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnLocationChange(listener: CapabilityListener) {
  const result = taroRuntime.onLocationChange(listener)
  console.log('tt.onLocationChange called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
