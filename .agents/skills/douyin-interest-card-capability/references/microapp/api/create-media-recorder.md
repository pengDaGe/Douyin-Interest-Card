# tt.createMediaRecorder

小程序中的 Canvas 录制器 MediaRecorder 可以录制 Canvas（v2） 上绘制的所有画面，可以精确的控制录制的开始暂停，并且在录制结束时会自动导出 mp4 视频文件。

## 能力信息

- 调用入口：`tt.createMediaRecorder`
- 调用形式：同步
- 能力分类：`media/canvas-recording`
- 最低基础库：`2.52.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/canvas-recording/tt-create-media-recorder

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `canvas` | Canvas | 是 | 无 | 2.52.0 | 要录制的 Canvas 实例，可通过 SelectorQuery 或者 tt.createOffscreenCanvas 获取。 |
| `options` | object | 否 | - | 2.52.0 | 选项 |
| `options.width` | number | 否 | 480 | 2.52.0 | 视频文件的宽度 |
| `options.height` | number | 否 | 640 | 2.52.0 | 视频文件的高度 |
| `options.videoBitsPerSecond` | number | 否 | 3000 | 2.52.0 | 视频文件比特率，单位 kbps |
| `options.gop` | number | 否 | 12 | 2.52.0 | 视频文件的关键帧间隔（key frame interval） |
| `options.fps` | number | 否 | 60 | 2.52.0 | 视频文件的 fps，实际产出的视频文件的帧率可能和此处给定的帧率不一致<br>注意，如果将 fps 设置为 0，那么录制器会进入手动录制模式，在手动录制模式中需要在 start 之后主动触发 requestFrame 调用才会录制一帧，而在自动录制模式中 start 之后会自动录制每一帧。手动模式允许用户对录制视频的方式进行更加精细的控制。 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `MediaRecorder` | MediaRecorder | 未标注 | - | 2.52.0 | MediaRecorder |

## 返回实例：`MediaRecorder`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `destroy` | 销毁 Canvas 录制器并释放资源，建议在不使用录制器后及时调用本函数释放资源。 | 2.52.0 | [原子能力说明](media-recorder-destroy.md) |
| `MediaRecorder.destroy()` | 销毁录制器 | 2.52.0 | - |
| `onError` | 设置录制错误时的回调 | 2.52.0 | [原子能力说明](media-recorder-on-error.md) |
| `onStart` | 设置开始录制时的回调 | 2.52.0 | [原子能力说明](media-recorder-on-start.md) |
| `onStop` | 设置录制结束时的回调 | 2.52.0 | [原子能力说明](media-recorder-on-stop.md) |
| `pause` | 暂停录制 | 2.52.0 | [原子能力说明](media-recorder-pause.md) |
| `requestFrame` | 手动录制当前帧 | 2.52.0 | [原子能力说明](media-recorder-request-frame.md) |
| `resume` | 恢复录制 | 2.52.0 | [原子能力说明](media-recorder-resume.md) |
| `start` | 开始录制 | 2.52.0 | [原子能力说明](media-recorder-start.md) |
| `stop` | 停止录制 | 2.52.0 | [原子能力说明](media-recorder-stop.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-create-media-recorder)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createMediaRecorder: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateMediaRecorder(...args: unknown[]) {
  const result = taroRuntime.createMediaRecorder(...args)
  console.log('tt.createMediaRecorder result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
