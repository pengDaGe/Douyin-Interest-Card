# tt.createEffectCameraStream

创建并返回特效相机数据流实例 EffectCameraStream,通过该对象的 API 可操作相机数据的开始、暂停、绘制等能力。同步 API。

## 能力信息

- 调用入口：`tt.createEffectCameraStream`
- 调用形式：同步
- 能力分类：`media/effect-camera`
- 最低基础库：`2.19.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/effect-camera/tt-create-effect-camera-stream

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `page` | unknown | 是 | - | - | Page 为当前页面实例 |

## 返回值

返回 `EffectCameraStream` 实例。实例属性和方法见下方说明。

## 返回实例：`EffectCameraStream`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `dispose` | 关闭相机并释放相机资源，释放后将无法调用 EffectCameraStream 上的 API，如需调用，请通过 tt.createEffectCameraStream 重新创建。 | 2.19.0 | [原子能力说明](effect-camera-stream-dispose.md) |
| `offError` | 取消对 EffectCameraStream 生命周期错误事件的监听，包括：request, play, stop。取消后 EffectCameraStream.onError 将不触发。 | 2.19.0 | [原子能力说明](effect-camera-stream-off-error.md) |
| `offPlay` | 取消监听相机开启事件，取消后 EffectCameraStream.onPlay 中的回调参数将不被触发。 | 2.19.0 | [原子能力说明](effect-camera-stream-off-play.md) |
| `offRequest` | 取消监听相机资源请求事件，取消后 EffectCameraStream.onRequest 的回调参数将不被触发。 | 2.19.0 | [原子能力说明](effect-camera-stream-off-request.md) |
| `offStop` | 取消监听相机暂停事件。取消后 EffectCameraStream.onStop 中的回调参数将不被触发。 | 2.19.0 | [原子能力说明](effect-camera-stream-off-stop.md) |
| `onError` | 监听 EffectCameraStream 生命周期中的业务错误，包括：request, play, stop。可通过 EffectCameraStream.offError 取消监听。 | 2.9.0 | [原子能力说明](effect-camera-stream-on-error.md) |
| `onPlay` | 监听相机开启事件成功事件，资源请求成功后触发。可通过 EffectCameraStream.offPlay 取消监听。 | 2.19.0 | [原子能力说明](effect-camera-stream-on-play.md) |
| `onRequest` | 监听相机资源请求成功事件，资源请求成功后触发，可通过 EffectCameraStream.offRequest 取消监听。 | 2.19.0 | [原子能力说明](effect-camera-stream-on-request.md) |
| `onStop` | 监听相机暂停事件(EffectCameraStream.stop)成功事件。可通过 EffectCameraStream.offStop 取消监听。 | 2.19.0 | [原子能力说明](effect-camera-stream-on-stop.md) |
| `paintTo` | 将相机数据绘制到指定的 canvas 画布区域（仅适用于 canvas V2）。 | 2.19.0 | [原子能力说明](effect-camera-stream-paint-to.md) |
| `play` | 开启相机，通过 EffectCameraStream.onPlay 可监听该请求成功事件，成功后返回相机数据 EffectCameraVideo 实例。通过 EffectCameraStream.onError 可监听该请求失败事件。 | 2.19.0 | [原子能力说明](effect-camera-stream-play.md) |
| `request` | 设置数据源（相机）参数，并请求相机资源，用户授权后将占用相机资源。通过 EffectCameraStream.onRequest 可监听该请求成功事件。通过 EffectCameraStream.onError 可监听请求失败事件。 | 2.19.0 | [原子能力说明](effect-camera-stream-request.md) |
| `stop` | 暂停相机的使用并停止更新数据，调用后若有其他数据流处理事件，则继续执行该处理逻辑到 stop 前的最后一帧（没有销毁底层相机图像缓冲区，只是不再更新数据）。通过 EffectCameraStream.onStop 可监听该请求成功事件。通过 EffectCameraStream.onError 可监听该请求失败事件。 | 2.19.0 | [原子能力说明](effect-camera-stream-stop.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  page: unknown
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  createEffectCameraStream: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateEffectCameraStream(options: CapabilityOptions) {
  const result = taroRuntime.createEffectCameraStream({
    ...options,
  })
  console.log('tt.createEffectCameraStream return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
