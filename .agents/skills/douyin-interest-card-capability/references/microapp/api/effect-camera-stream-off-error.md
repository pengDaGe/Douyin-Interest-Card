# tt.EffectCameraStream.offError

取消对 EffectCameraStream 生命周期错误事件的监听，包括：request, play, stop。取消后 EffectCameraStream.onError 将不触发。

## 能力信息

- 调用入口：`tt.EffectCameraStream.offError`
- 调用形式：同步
- 能力分类：`media/effect-camera/effect-camera-stream`
- 最低基础库：`2.19.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/effect-camera/effect-camera-stream/off-error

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

type EffectCameraStreamInstance = { offError: (...args: unknown[]) => unknown }

export function callEffectCameraStreamOffError(
  instance: EffectCameraStreamInstance,
  ...args: unknown[]
) {
  const result = instance.offError(...args)
  console.log('tt.EffectCameraStream.offError result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
