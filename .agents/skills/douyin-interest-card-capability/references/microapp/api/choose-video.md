# tt.chooseVideo

从系统相册中选择视频,或使用相机拍摄视频,返回视频的临时文件路径。

## 能力信息

- 调用入口：`tt.chooseVideo`
- 调用形式：异步
- 能力分类：`media/video`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/tt-choose-video

## 使用前检查

- 使用限制：该 API 需要用户授权方可调用，详细信息可参考 用户授权 。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `camera` | string | 否 | back | 1.0.0 | 拉起前置摄像头(front)或后置摄像头(back)，默认是后置摄像头， Android 暂不支持 |
| `sourceType` | array | 否 | ["album","camera"] | 1.0.0 | 指定视频来源为相册(album)或相机(camera) ，默认两者都有 |
| `compressed` | boolean | 否 | true | 1.0.0 | 是否需要压缩视频源文件，默认值为 true，需要压缩， Android 暂不支持 |
| `maxDuration` | number | 否 | 60 | 1.0.0 | 选择视频的最大时长（单位：s） |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.width` | number | 未标注 | - | 1.0.0 | 选定视频的视频宽度（单位：px） |
| `res.height` | number | 未标注 | - | 1.0.0 | 选定视频的高度（单位：px） |
| `res.tempFilePath` | string | 未标注 | - | 1.0.0 | 选定视频的临时文件路径 |
| `res.duration` | number | 未标注 | - | 1.0.0 | 选定视频的时间长度 (单位：s) |
| `res.size` | number | 未标注 | - | 1.0.0 | 选定视频的数据量大小（单位：B） |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "chooseVideo:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "chooseVideo:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 119795 | canceled by user | 用户取消 | - |
| 119795 | chooseVideo:fail cancel | 用户取消 | 用户取消，不需要特殊处理 |
| 119790 | chooseVideo:fail auth deny | 用户拒绝授权小程序权限 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 119701 | chooseVideo:fail over the max duration | 视频超过最大时长 | 传入更大的maxDuration |
| 119791 | chooseVideo:fail Internal error: xxx | 内部错误，指内部错误，但不需要给开发者感知具体错误原因 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 119791 | chooseVideo:failinternal error: ${err.message} | 内部错误，指内部错误，但不需要给开发者感知具体错误原因 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 119789 | chooseVideo:fail system auth deny | 用户错误 | 用户未授予系统权限，请引导用户按需授权 |
| 119779 | chooseVideo:fail api scope is not declared in the privacy agreement | 隐私能力不在申请的 scope 内 | 检查隐私协议 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/video/tt-choose-video&prevLink=https://developer.open-douyin.com/ide/minicode/Jm4Avhh)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  camera?: string
  sourceType?: unknown[]
  compressed?: boolean
  maxDuration?: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  chooseVideo: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callChooseVideo(options: CapabilityOptions) {
  const result = taroRuntime.chooseVideo({
    ...options,
    success: (value) => {
      console.log('tt.chooseVideo success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.chooseVideo fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.chooseVideo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
