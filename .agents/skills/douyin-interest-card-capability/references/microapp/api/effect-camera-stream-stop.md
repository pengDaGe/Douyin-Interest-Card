# tt.EffectCameraStream.stop

暂停相机的使用并停止更新数据，调用后若有其他数据流处理事件，则继续执行该处理逻辑到 stop 前的最后一帧（没有销毁底层相机图像缓冲区，只是不再更新数据）。通过 EffectCameraStream.onStop 可监听该请求成功事件。通过 EffectCameraStream.onError 可监听该请求失败事件。

## 能力信息

- 调用入口：`tt.EffectCameraStream.stop`
- 调用形式：同步
- 能力分类：`media/effect-camera/effect-camera-stream`
- 最低基础库：`2.19.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/effect-camera/effect-camera-stream/stop

## 参数

无。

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

type EffectCameraStreamInstance = { stop: (...args: unknown[]) => unknown }

export function callEffectCameraStreamStop(
  instance: EffectCameraStreamInstance,
  ...args: unknown[]
) {
  const result = instance.stop(...args)
  console.log('tt.EffectCameraStream.stop result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
