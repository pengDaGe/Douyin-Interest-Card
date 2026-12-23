# tt.getBackgroundAudioManager

获取全局唯一的背景音频管理器 BackgroundAudioManager。

## 能力信息

- 调用入口：`tt.getBackgroundAudioManager`
- 调用形式：同步
- 能力分类：`media/audio`
- 最低基础库：`1.36.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/audio/tt-get-background-audio-manager

## 参数

无。

## 返回值

返回 `BackgroundAudioManager` 实例。实例属性和方法见下方说明。

## 返回实例：`BackgroundAudioManager`

### 可设置属性

| 属性 | 类型 | 默认值 | 必填 | 最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | '' | 否 | 1.36.0 | 音频源地址, 默认为空字符串，当设置了新的 src 时，会自动开始播放，仅支持临时路径（如通过下载到本地的音频地址）、网络地址(需在小程序开发者平台配置域名白名单)，所支持的格式同系统音频播放器 |
| `startTime` | number | 0 | 否 | 1.36.0 | 开始播放的位置（单位：s） |
| `title` | string | 小程序 AppID | 否 | 1.36.0 | 音频标题, 用于原生音频播放器音频标题 |
| `epname` | string | '' | 否 | 1.36.0 | 专辑名 |
| `singer` | string | '' | 否 | 1.36.0 | 歌手名，原生音频播放器中的分享功能，分享出去的卡片简介，也将使用该值 |
| `coverImgUrl` | string | 小程序图标 | 否 | 1.36.0 | 封面图 URL，用于做原生音频播放器背景图。原生音频播放器中的分享功能，分享出去的卡片配图及背景也将使用该图 |
| `webUrl` | string | '' | 否 | 1.36.0 | 页面链接，原生音频播放器中的分享功能，分享出去的卡片简介，也将使用该值 |
| `protocol` | string | 'http' | 否 | 1.36.0 | 音频协议。默认值为 http，设置 HLS 可以支持播放 HLS 协议的直播音频 |
| `audioPage` | Object | ​ | 否 | 1.36.0 | 设置点击悬浮控件/通知栏跳转当前小程序指定页面，数据格式为 {path:"(音乐播放路径)",query:{name:''}} |
| `playbackRate` | number | 1 | 否 | 2.33.0 | 播放速度。范围 0.5 ～ 2.0，默认为 1 |

### 只读属性

| 属性 | 类型 | 默认值 | 必填 | 最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `duration` | number | ​ | ​ | 1.36.0 | 当前音频总时长(单位：s) |
| `currentTime` | number | ​ | ​ | 1.36.0 | 当前音频进度(单位：s) |
| `paused` | boolean | ​ | ​ | 1.36.0 | 当前音频是否处于暂停状态 |
| `buffered` | number | ​ | ​ | 1.36.0 | 当前音频已缓冲部分(单位：s) |

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `offCanplay` | 移除 onCanplay 绑定的事件处理函数。 | 1.36.0 | [原子能力说明](background-audio-manager-off-canplay.md) |
| `offEnded` | 移除 onEnded 绑定的事件处理函数。 | 1.36.0 | [原子能力说明](background-audio-manager-off-ended.md) |
| `offError` | 移除 onError 绑定的事件处理函数 | 1.36.0 | [原子能力说明](background-audio-manager-off-error.md) |
| `offNext` | 移除 onNext 绑定的事件处理函数 | 1.36.0 | [原子能力说明](background-audio-manager-off-next.md) |
| `offPause` | 移除 onPause 绑定的事件处理函数。 | 1.36.0 | [原子能力说明](background-audio-manager-off-pause.md) |
| `offPlay` | 移除 onPlay 绑定的事件处理函数。 | 1.36.0 | [原子能力说明](background-audio-manager-off-play.md) |
| `offPrev` | 移除 onPrev 绑定的事件处理函数 | 1.36.0 | [原子能力说明](background-audio-manager-off-prev.md) |
| `offSeeked` | 移除 onSeeked 绑定的事件处理函数 | 1.36.0 | [原子能力说明](background-audio-manager-off-seeked.md) |
| `offSeeking` | 移除 onSeeking 绑定的事件处理函数 | 1.36.0 | [原子能力说明](background-audio-manager-off-seeking.md) |
| `offStop` | 移除 onStop 绑定的事件处理函数。 | 1.36.0 | [原子能力说明](background-audio-manager-off-stop.md) |
| `offTimeUpdate` | 移除 onTimeUpdate 绑定的事件处理函数。 | 1.36.0 | [原子能力说明](background-audio-manager-off-time-update.md) |
| `offWaiting` | 取消监听 BackgroundAudioManager.onWaiting 绑定的事件处理函数。 | 1.36.0 | [原子能力说明](background-audio-manager-off-waiting.md) |
| `onCanplay` | 监听背景音频进入可播放状态事件。但不保证后面可以流畅播放。 | 1.36.0 | [原子能力说明](background-audio-manager-on-canplay.md) |
| `onEnded` | 监听背景音频自然播放结束事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-ended.md) |
| `onError` | 监听背景音频播放错误事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-error.md) |
| `onNext` | 监听用户在系统音乐播放面板点击下一曲事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-next.md) |
| `onPause` | 监听背景音频暂停事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-pause.md) |
| `onPlay` | 监听背景音频播放事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-play.md) |
| `onPrev` | 监听用户在系统音乐播放面板点击上一曲事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-prev.md) |
| `onSeeked` | 监听背景音频完成跳转操作事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-seeked.md) |
| `onSeeking` | 监听背景音频开始跳转操作事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-seeking.md) |
| `onStop` | 监听背景音频停止事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-stop.md) |
| `onTimeUpdate` | 监听背景音频播放进度更新事件。 | 1.36.0 | [原子能力说明](background-audio-manager-on-time-update.md) |
| `onWaiting` | 监听加载中事件，当音频因为数据不足，需要停下来加载时会触发，音频开始播放后需要停下来加载资源时也会触发，此时首先会暂停播放，待资源加载完成后继续播放。 | 1.36.0 | [原子能力说明](background-audio-manager-on-waiting.md) |
| `pause` | 暂停播放。 | 1.36.0 | [原子能力说明](background-audio-manager-pause.md) |
| `play` | 播放背景音频。 | 1.36.0 | [原子能力说明](background-audio-manager-play.md) |
| `seek` | 跳转到 position 指定的位置播放，数据格式为 number，单位为 s。 | 1.36.0 | [原子能力说明](background-audio-manager-seek.md) |
| `stop` | 停止播放。 | 1.36.0 | [原子能力说明](background-audio-manager-stop.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getBackgroundAudioManager: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetBackgroundAudioManager(...args: unknown[]) {
  const result = taroRuntime.getBackgroundAudioManager(...args)
  console.log('tt.getBackgroundAudioManager result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
