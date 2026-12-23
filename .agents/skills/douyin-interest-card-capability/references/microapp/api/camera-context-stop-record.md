# tt.CameraContext.stopRecord

结束录像。

## 能力信息

- 调用入口：`tt.CameraContext.stopRecord`
- 调用形式：异步
- 能力分类：`media/camera/camera-context`
- 最低基础库：`2.41.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/camera/camera-context/camera-context-stop-record

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `compressed` | boolean | 否 | - | 2.41.0 | 启动视频压缩，压缩效果同 chooseVideo，需要压缩，Android 暂不支持 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.41.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.41.0 | "CameraContext.stopRecord:ok" |
| `res.duration` | number | 未标注 | - | 2.41.0 | 视频时长（单位：ms） |
| `res.width` | string | 未标注 | - | 2.41.0 | 视频宽度（单位：px） |
| `res.height` | string | 未标注 | - | 2.41.0 | 视频高度（单位：px） |
| `res.size` | number | 未标注 | - | 2.41.0 | 本地文件大小（单位：byte） |
| `res.tempThumbPath` | string | 未标注 | - | 2.41.0 | 封面图片文件的临时路径 (本地路径)，jpeg 格式 |
| `res.tempVideoPath` | string | 未标注 | - | 2.41.0 | 视频的文件的临时路径 (本地路径)，mp4 格式 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.41.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.41.0 | "CameraContext.stopRecord:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 132190 | CameraContext.stopRecord:fail auth deny | 拒绝授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 132191 | CameraContext.stopRecord:fail Internal error: xxx | - | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 132110 | CameraContext.stopRecord:fail is not recording | 未录像 | 当前没有录像，无需调用停止方法 |
| 132114 | CameraContext.stopRecord:fail not allow to invoke at 'scanCode' mode | 扫码模式不允许调用 | 扫码模式不允许调用 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/camera-context-stop-record)

先通过 `Taro.createCameraContext()` 取得 `CameraContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  compressed?: boolean
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type CameraContextInstance = {
  stopRecord: (options: CapabilityOptions) => unknown
}

export function callCameraContextStopRecord(
  instance: CameraContextInstance,
  options: CapabilityOptions,
) {
  const result = instance.stopRecord({
    ...options,
    success: (value) => {
      console.log('tt.CameraContext.stopRecord success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.CameraContext.stopRecord fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.CameraContext.stopRecord return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
