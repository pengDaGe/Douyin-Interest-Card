# tt.canIUseVideoFormat

用于判断是否支持特定编码格式的视频资源。目前只支持 .mp4 和 .m3u8 封装格式的视频判断。​
​在保证同等画质的情况下，H.265 编码格式的视频整体效果（如首帧耗时、卡顿情况等）均优于 H.264，可通过此 API 判断是否支持 H.265，然后选择更合适的视频资源进行播放。​
​由于此 API 是异步实现，等待接口回调成功会有一定耗时，建议在接口成功回调前，默认不使用 H.265 编码格式视频资源；成功回调后，再根据结果来进行使用，避免导致首次视频渲染的首帧耗时过长。​

## 能力信息

- 调用入口：`tt.canIUseVideoFormat`
- 调用形式：异步
- 能力分类：`media/video`
- 最低基础库：`3.19.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/tt-can-i-use-video-format

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `format` | enum | 是 | - | 3.19.0 | 视频编码格式，目前仅支持 H.265​ |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.19.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.19.0 | "canIUseVideoFormat:ok" |
| `res.result` | boolean | 未标注 | - | 3.19.0 | 表示是否支持特定编码格式的视频​ |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.19.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.19.0 | "canIUseVideoFormat:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 171885 | canIUseVideoFormat:fail network unavailable | 用户错误 | 用户网络不佳，若此错误频繁出现建议加入超时重试逻辑 |
| 171891 | canIUseVideoFormat:fail Internal error server error xxx | 请求出错 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 171801 | canIUseVideoFormat:fail network error:%s, code=%d | 网络错误 | - |
| 171802 | canIUseVideoFormat:fail API permission denied | 平台关闭H265判断 | 平台关闭H265判断，可通过 创建工单 反馈，咨询功能开启计划 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/video/tt-can-i-use-video-format)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  format: "H.265"
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  canIUseVideoFormat: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCanIUseVideoFormat(options: CapabilityOptions) {
  const result = taroRuntime.canIUseVideoFormat({
    ...options,
    success: (value) => {
      console.log('tt.canIUseVideoFormat success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.canIUseVideoFormat fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.canIUseVideoFormat return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
