# tt.chooseMedia

调用该 API 拍摄或从手机相册中选择图片或视频。

## 能力信息

- 调用入口：`tt.chooseMedia`
- 调用形式：异步
- 能力分类：`media/video`
- 最低基础库：`2.41.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/tt-choose-media

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `camera` | enum | 否 | 'back' | 2.41.0 | 仅在 sourceType 为 camera 时生效，'front' 使用前置摄像头，'back' 使用后置摄像头，Android 暂不支持拉起前置摄像头 |
| `count` | number | 否 | 9 | 2.41.0 | 最多可以选择的文件个数，不能超过 20。 |
| `mediaType` | array | 否 | ["image", "video"] | 2.41.0 | 支持的媒体类型 |
| `sourceType` | array | 否 | ["album", "camera"] | 2.41.0 | 图片和视频选择的来源 |
| `maxDuration` | number | 否 | 10 | 2.41.0 | 录制视频的最大时长，单位秒。时间范围为 3s 至 60s 之间（传入时间范围不符合规范则设置为默认值）。从相册选择的视频无时长限制。 |
| `sizeType` | array | 否 | - | 2.41.0 | 仅对 mediaType 为 image 时有效，是否压缩所选文件,默认压缩 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.41.0 | object 类型，属性如下： |
| `res.tempFiles` | array | 未标注 | - | 2.41.0 | 本地临时文件列表 |
| `res.tempFiles.tempFilePath` | string | 未标注 | - | 2.41.0 | 本地临时文件路径 （本地路径） |
| `res.tempFiles.size` | number | 未标注 | - | 2.41.0 | 本地临时文件大小，单位 B |
| `res.tempFiles.mediaType` | string | 未标注 | - | 2.41.0 | 媒体类型。（image/video） |
| `res.tempFiles.duration` | number | 未标注 | - | 2.41.0 | 视频的时间长度（文件类型是视频时才返回） |
| `res.tempFiles.height` | number | 未标注 | - | 2.41.0 | 视频的高度（文件类型是视频时才返回，视频太短无法返回） |
| `res.tempFiles.width` | number | 未标注 | - | 2.41.0 | 视频的宽度（文件类型是视频时才返回，视频太短无法返回） |
| `res.errMsg` | string | 未标注 | - | 2.41.0 | "chooseMedia:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.41.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.41.0 | "chooseMedia:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 113395 | canceled by user | 用户主动取消操作 | - |
| 113395 | chooseMedia:fail cancel | 用户取消 | 用户取消，不需要特殊处理 |
| 113390 | chooseMedia:fail auth deny | 用户拒绝授权小程序权限 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 113386 | chooseMedia:fail cannot be called frequently | 开发者错误 | 该能力有调用频率限制，请勿频繁调用该能力 |
| 113389 | chooseMedia:fail system auth deny | 用户错误 | 用户未授予系统权限，请引导用户按需授权 |
| 113391 | chooseMedia:fail Internal error xxx | 内部错误，指内部错误，但不需要给开发者感知具体错误原因 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 113399 | chooseMedia:fail the value of params.maxDuration should be greater than or equal to 3 | 参数校验错误 | 检查入参 |
| 113379 | chooseMedia:fail api scope is not declared in the privacy agreement | 隐私能力不在申请的 scope 内 | 检查隐私协议 |
| 113380 | chooseMedia:fail privacy permission is not authorized | 隐私协议未授权 | 用户未授权隐私协议，请引导用户按需授权 |
| 113392 | chooseMedia:fail native exception | 客户端异常 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/video/tt-choose-media&prevLink=%E6%AD%A4%E5%A4%84%E8%B4%B4%E9%93%BE%E6%8E%A5)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  camera?: "front" | "back"
  count?: number
  mediaType?: unknown[]
  sourceType?: unknown[]
  maxDuration?: number
  sizeType?: unknown[]
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  chooseMedia: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callChooseMedia(options: CapabilityOptions) {
  const result = taroRuntime.chooseMedia({
    ...options,
    success: (value) => {
      console.log('tt.chooseMedia success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.chooseMedia fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.chooseMedia return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
