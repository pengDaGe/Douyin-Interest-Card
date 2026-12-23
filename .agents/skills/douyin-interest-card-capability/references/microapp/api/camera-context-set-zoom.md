# tt.CameraContext.setZoom

设置 Camera 缩放级别。

## 能力信息

- 调用入口：`tt.CameraContext.setZoom`
- 调用形式：异步
- 能力分类：`media/camera/camera-context`
- 最低基础库：`1.78.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/camera/camera-context/camera-context-set-zoom

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `zoom` | number | 是 | - | 1.78.0 | 缩放级别，范围[1, maxZoom]。zoom 可取小数，精确到小数后一位。maxZoom 可在 bindinitdone 返回值中获取 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.78.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.78.0 | "CameraContext.setZoom:ok" |
| `res.zoom` | number | 未标注 | - | 1.78.0 | 实际设置的缩放级别。由于系统限制，某些机型可能无法设置成指定值，会改用最接近的可设值。 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.78.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.78.0 | "CameraContext.setZoom:fail" + 详细错误信息 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/camera/camera-context/camera-context-set-zoom&prevLink=https://developer.open-douyin.com/ide/minicode/LTX72NP)

先通过 `Taro.createCameraContext()` 取得 `CameraContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  zoom: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type CameraContextInstance = {
  setZoom: (options: CapabilityOptions) => unknown
}

export function callCameraContextSetZoom(
  instance: CameraContextInstance,
  options: CapabilityOptions,
) {
  const result = instance.setZoom({
    ...options,
    success: (value) => {
      console.log('tt.CameraContext.setZoom success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.CameraContext.setZoom fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.CameraContext.setZoom return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
