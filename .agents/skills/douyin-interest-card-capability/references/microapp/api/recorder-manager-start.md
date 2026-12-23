# tt.RecorderManager.start

开始录音。该方法内部会申请录音权限，用户授权后方可录音，详细信息可参考 用户授权 。若用户拒绝授权，会触发 onError 回调。

## 能力信息

- 调用入口：`tt.RecorderManager.start`
- 调用形式：同步
- 能力分类：`media/record/recorder-manager`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/record/recorder-manager/recorder-manager-start

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `params` | object | 否 | - | 1.0.0 | 无 |
| `params.duration` | number | 否 | 60000 | 1.0.0 | 录音自动完成时长，单位 ms，最大值为 60000 ms |
| `params.format` | enum | 否 | aac | 1.0.0 | 录音格式。目前支持 pcm、wav、aac。 |
| `params.sampleRate` | enum | 否 | 8000 | 1.0.0 | 采样率，详见 sampleRate 的合法值 |
| `params.numberOfChannels` | number | 否 | 2 | 1.0.0 | 录音通道数，详见 numberOfChannels 的合法值 |
| `params.encodeBitRate` | number | 否 | 48000 | 1.0.0 | 码率 |
| `params.frameSize` | number | 否 | 8000 | 1.0.0 | 帧大小，单位 KB。如果设置了值，那么每当录音内容达到帧大小时会通过 onFrameRecorded 返回内容 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.91&sdk_version=1.0.0.57&entry=pages/API/recorder-manager-start&codes_select=js,ttml,ttss)

先通过 `Taro.getRecorderManager()` 取得 `RecorderManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  params?: Record<string, unknown>
  [key: string]: unknown
}

type RecorderManagerInstance = {
  start: (options: CapabilityOptions) => unknown
}

export function callRecorderManagerStart(
  instance: RecorderManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.start({
    ...options,
  })
  console.log('tt.RecorderManager.start return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
