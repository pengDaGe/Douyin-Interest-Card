# tt.EffectCameraStream.request

设置数据源（相机）参数，并请求相机资源，用户授权后将占用相机资源。通过 EffectCameraStream.onRequest 可监听该请求成功事件。通过 EffectCameraStream.onError 可监听请求失败事件。

## 能力信息

- 调用入口：`tt.EffectCameraStream.request`
- 调用形式：同步
- 能力分类：`media/effect-camera/effect-camera-stream`
- 最低基础库：`2.19.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/effect-camera/effect-camera-stream/request

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `orientation` | string | 否 | 'back' | 2.19.0 | 摄像头朝向，有效值 'back' 或 'front' |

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
  orientation?: string
  [key: string]: unknown
}

type EffectCameraStreamInstance = {
  request: (options: CapabilityOptions) => unknown
}

export function callEffectCameraStreamRequest(
  instance: EffectCameraStreamInstance,
  options: CapabilityOptions,
) {
  const result = instance.request({
    ...options,
  })
  console.log('tt.EffectCameraStream.request return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
