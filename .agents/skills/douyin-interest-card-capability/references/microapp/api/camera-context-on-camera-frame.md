# tt.CameraContext.onCameraFrame

获取 Camera 实时帧数据，返回监听器 CameraFrameListener 。

## 能力信息

- 调用入口：`tt.CameraContext.onCameraFrame`
- 调用形式：同步
- 能力分类：`media/camera/camera-context`
- 最低基础库：`1.78.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/camera/camera-context/camera-context-on-camera-frame

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.78.0 | 回调函数 |
| `callback.params` | object | 是 | - | 1.78.0 | 无 |
| `callback.params.width` | number | 是 | - | 1.78.0 | 图像数据矩形的宽度(单位：像素) |
| `callback.params.height` | number | 是 | - | 1.78.0 | 图像数据矩形的高度 |
| `callback.params.data` | ArrayBuffer | 是 | - | 1.78.0 | 图像像素点数据，一维数组，每四项表示一个像素点的 rgba |
| `callback.params.timestamp` | number | 是 | - | 1.78.0 | 当前相机画面对应的时间戳，单位是纳秒 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `CameraFrameListener` | object | 未标注 | - | 1.78.0 | CameraFrameListener |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/iM8y4WD6)

先通过 `Taro.createCameraContext()` 取得 `CameraContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type CameraContextInstance = { onCameraFrame: (listener: CapabilityListener) => unknown }

export function callCameraContextOnCameraFrame(
  instance: CameraContextInstance,
  listener: CapabilityListener,
) {
  const result = instance.onCameraFrame(listener)
  console.log('tt.CameraContext.onCameraFrame called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
