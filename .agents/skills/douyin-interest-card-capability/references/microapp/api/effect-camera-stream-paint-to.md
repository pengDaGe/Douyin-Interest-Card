# tt.EffectCameraStream.paintTo

将相机数据绘制到指定的 canvas 画布区域（仅适用于 canvas V2）。

## 能力信息

- 调用入口：`tt.EffectCameraStream.paintTo`
- 调用形式：同步
- 能力分类：`media/effect-camera/effect-camera-stream`
- 最低基础库：`2.19.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/effect-camera/effect-camera-stream/paint-to

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `canvas` | unknown | 是 | - | 2.19.0 | 绘制到的目标画布对象 |
| `dx` | number | 否 | 0 | 2.19.0 | 绘制到 canvas 的 x 轴位置 |
| `dy` | number | 否 | 0 | 2.19.0 | 绘制到 canvas 的 y 轴位置 |
| `sx` | number | 否 | 0 | 2.19.0 | 要绘制 Video 对象的起始 x 轴位置位置，即截取视频的起始位置坐标 |
| `sy` | number | 否 | 0 | 2.19.0 | 要绘制 Video 对象的起始 y 轴位置位置，即截取视频的起始位置坐标 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `Taro.createEffectCameraStream(...) 返回的实例` 取得 `EffectCameraStream` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  canvas: unknown
  dx?: number
  dy?: number
  sx?: number
  sy?: number
  [key: string]: unknown
}

type EffectCameraStreamInstance = {
  paintTo: (options: CapabilityOptions) => unknown
}

export function callEffectCameraStreamPaintTo(
  instance: EffectCameraStreamInstance,
  options: CapabilityOptions,
) {
  const result = instance.paintTo({
    ...options,
  })
  console.log('tt.EffectCameraStream.paintTo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
