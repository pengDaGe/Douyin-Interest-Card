# tt.getLocation

获取设备当前的地理位置。模糊定位

## 能力信息

- 调用入口：`tt.getLocation`
- 调用形式：异步
- 能力分类：`location`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/location/tt-get-location

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `type` | enum | 否 | wgs84 | 1.0.0 | 指定坐标系类型，可以是 wgs84 或 gcj02 |
| `isHighAccuracy` | boolean | 否 | false | 2.26.0 | 开启高精度定位（具体信息见 高精度定位运营规范 ） |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

无。

### `fail`

调用失败时的回调函数

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 110501 | getLocation:fail locate fail, ${reason} | - | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  type?: "wgs84" | "gcj02"
  isHighAccuracy?: boolean
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getLocation: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetLocation(options: CapabilityOptions) {
  const result = taroRuntime.getLocation({
    ...options,
    success: (value) => {
      console.log('tt.getLocation success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getLocation fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getLocation return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
