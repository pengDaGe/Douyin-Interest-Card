# tt.EffectCameraStream.onPlay

监听相机开启事件成功事件，资源请求成功后触发。可通过 EffectCameraStream.offPlay 取消监听。

## 能力信息

- 调用入口：`tt.EffectCameraStream.onPlay`
- 调用形式：同步
- 能力分类：`media/effect-camera/effect-camera-stream`
- 最低基础库：`2.19.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/effect-camera/effect-camera-stream/on-play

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

type EffectCameraStreamInstance = { onPlay: (...args: unknown[]) => unknown }

export function callEffectCameraStreamOnPlay(
  instance: EffectCameraStreamInstance,
  ...args: unknown[]
) {
  const result = instance.onPlay(...args)
  console.log('tt.EffectCameraStream.onPlay result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
