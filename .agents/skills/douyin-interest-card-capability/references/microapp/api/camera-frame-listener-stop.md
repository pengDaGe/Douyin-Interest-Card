# tt.CameraFrameListener.stop

停止监听帧数据。

## 能力信息

- 调用入口：`tt.CameraFrameListener.stop`
- 调用形式：异步
- 能力分类：`media/camera/camera-frame-listener`
- 最低基础库：`1.78.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/camera/camera-frame-listener/camera-frame-listener-stop

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.78.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.78.0 | "CameraFrameListener.stop:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.78.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.78.0 | "CameraFrameListener.stop:fail" + 详细错误信息 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/camera/camera-frame-listener/camera-frame-listener-stop&prevLink=https://developer.open-douyin.com/ide/minicode/FuQcEyJ)

先通过 `Taro.createCameraContext().onCameraFrame(...) 返回的实例` 取得 `CameraFrameListener` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type CameraFrameListenerInstance = {
  stop: (options: CapabilityOptions) => unknown
}

export function callCameraFrameListenerStop(
  instance: CameraFrameListenerInstance,
  options: CapabilityOptions,
) {
  const result = instance.stop({
    ...options,
    success: (value) => {
      console.log('tt.CameraFrameListener.stop success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.CameraFrameListener.stop fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.CameraFrameListener.stop return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
