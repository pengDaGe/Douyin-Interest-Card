# tt.CameraContext.takePhoto

拍摄照片。

## 能力信息

- 调用入口：`tt.CameraContext.takePhoto`
- 调用形式：异步
- 能力分类：`media/camera/camera-context`
- 最低基础库：`2.41.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/camera/camera-context/camera-context-take-photo

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `quality` | enum | 是 | normal | 2.41.0 | 成像质量 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.41.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.41.0 | "CameraContext.takePhoto:ok" |
| `res.size` | number | 未标注 | - | 2.41.0 | 本地文件大小（单位：B） |
| `res.width` | string | 未标注 | - | 2.41.0 | 图片宽度（单位：px） |
| `res.height` | string | 未标注 | - | 2.41.0 | 图片高度（单位：px） |
| `res.tempImagePath` | string | 未标注 | - | 2.41.0 | 照片文件的临时路径 (本地路径)，Android 是 jpg 图片格式，iOS 是 png |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.41.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.41.0 | "CameraContext.takePhoto:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 132313 | CameraContext.takePhoto:fail operation is in progress, please do not call again | 已经在拍照 | 当前已有拍照任务，请勿重复调用 |
| 132391 | CameraContext.takePhoto:fail Internal error xxx | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 132311 | CameraContext.takePhoto:fail takePhoto:fail acquire image fail | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 132392 | CameraContext.takePhoto:fail native exception xxx | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/camera/camera-context/camera-context-take-photo&prevLink=https://developer.open-douyin.com/ide/minicode/LtphQXt)

先通过 `Taro.createCameraContext()` 取得 `CameraContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  quality: "high" | "normal" | "low"
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type CameraContextInstance = {
  takePhoto: (options: CapabilityOptions) => unknown
}

export function callCameraContextTakePhoto(
  instance: CameraContextInstance,
  options: CapabilityOptions,
) {
  const result = instance.takePhoto({
    ...options,
    success: (value) => {
      console.log('tt.CameraContext.takePhoto success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.CameraContext.takePhoto fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.CameraContext.takePhoto return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
