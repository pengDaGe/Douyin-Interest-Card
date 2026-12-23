# tt.CameraFrameListener.start

开始监听帧数据。开始监听后， CameraContext.onCameraFrame 回调中开始接收帧数据。

## 能力信息

- 调用入口：`tt.CameraFrameListener.start`
- 调用形式：同步
- 能力分类：`media/camera/camera-frame-listener`
- 最低基础库：`1.78.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/camera/camera-frame-listener/camera-frame-listener-start

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/camera/camera-frame-listener/camera-frame-listener-start&prevLink=https://developer.open-douyin.com/ide/minicode/FuQcEyJ)

先通过 `Taro.createCameraContext().onCameraFrame(...) 返回的实例` 取得 `CameraFrameListener` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CameraFrameListenerInstance = { start: (...args: unknown[]) => unknown }

export function callCameraFrameListenerStart(
  instance: CameraFrameListenerInstance,
  ...args: unknown[]
) {
  const result = instance.start(...args)
  console.log('tt.CameraFrameListener.start result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
