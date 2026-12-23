# tt.createVideoContext

根据 video 组件 id 创建可以控制组件的上下文 VideoContext 对象。

## 能力信息

- 调用入口：`tt.createVideoContext`
- 调用形式：同步
- 能力分类：`media/video`
- 最低基础库：`1.18.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/tt-create-video-context

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `id` | string | 是 | - | 1.18.0 | ttml 中组件的 id |
| `component` | object | 否 | - | 1.18.0 | 在自定义组件下，当前组件实例的 this，以操作组件内 video 组件 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `VideoContext` | object | 未标注 | - | 1.18.0 | VideoContext |

## 返回实例：`VideoContext`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `exitFullScreen` | 退出全屏 | 1.18.0 | [原子能力说明](video-context-exit-full-screen.md) |
| `getMediaVolume` | 获取音量 | 2.65.0 | [原子能力说明](video-context-get-media-volume.md) |
| `pause` | 暂停视频 | 1.18.0 | [原子能力说明](video-context-pause.md) |
| `play` | 播放视频 | 1.18.0 | [原子能力说明](video-context-play.md) |
| `playbackRate` | 设置倍速播放 | 2.65.0 | [原子能力说明](video-context-playback-rate.md) |
| `requestFullScreen` | 进入全屏 | 1.18.0 | [原子能力说明](video-context-request-full-screen.md) |
| `seek` | 视频点播 | 1.18.0 | [原子能力说明](video-context-seek.md) |
| `setMediaVolume` | 设置音量 | 2.65.0 | [原子能力说明](video-context-set-media-volume.md) |
| `setWaterMark` | 设置水印 | 2.48.0 | [原子能力说明](video-context-set-water-mark.md) |
| `stop` | 停止视频 | 1.18.0 | [原子能力说明](video-context-stop.md) |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 157591 | createVideoContext:fail try creating video-context within non-exist page | 页面不存在 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 157599 | createVideoContext:fail inputs[1] should be object or undefined, but got xxx | 参数类型错误 | 检查入参 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/pg_tt-create-video-context&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createVideoContext: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateVideoContext(...args: unknown[]) {
  const result = taroRuntime.createVideoContext(...args)
  console.log('tt.createVideoContext result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
