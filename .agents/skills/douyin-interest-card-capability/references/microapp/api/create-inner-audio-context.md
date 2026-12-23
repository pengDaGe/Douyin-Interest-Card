# tt.createInnerAudioContext

创建并返回内部 audio 上下文 innerAudioContext 实例,通过它能够操作音频播放。

## 能力信息

- 调用入口：`tt.createInnerAudioContext`
- 调用形式：同步
- 能力分类：`media/audio`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/audio/tt-create-inner-audio-context

## 参数

无。

## 返回值

返回 `InnerAudioContext` 实例。实例属性和方法见下方说明。

## 返回实例：`InnerAudioContext`

### 可设置属性

| 属性 | 类型 | 默认值 | 必填 | 最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | '' | 是 | 1.0.0 | 音频资源地址，仅支持临时路径（如通过下载到本地的音频地址）、网络地址（该地址的域名必须在开发者平台 request 域名白名单中配置），只支持 mp3、wav、m4a、aac 格式。 |
| `startTime` | number | 0 | 否 | 1.0.0 | 开始播放的位置（单位：s） |
| `autoplay` | boolean | false | 否 | 1.0.0 | 是否自动播放 |
| `loop` | boolean | false | 否 | 1.0.0 | 是否自动循环 |
| `obeyMuteSwitch` | boolean | true | 否 | 1.0.0 | 是否遵循系统静音开关，当此参数为 false 时，即使用户打开了静音开关，也能继续发出声音 |
| `volume` | number | 1 | 否 | 1.0.0 | 当前音量，范围 0 ～ 1 |
| `playbackRate` | number | 1 | 否 | 2.33.0 | 播放速度。范围 0.5 ～ 2.0，默认为 1 |

### 只读属性

| 属性 | 类型 | 默认值 | 必填 | 最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `duration` | number | - | - | 1.0.0 | 当前音频总时长（单位：s），只有在当前有合法的 src 时返回 |
| `currentTime` | number | - | - | 1.0.0 | 当前音频进度（单位：s），只有在当前有合法的 src 时返回 |
| `paused` | boolean | - | - | 1.0.0 | 当前音频是否处于暂停状态 |
| `buffered` | number | - | - | 1.0.0 | 当前音频已缓冲部分（单位：s），仅保证当前播放时间点到此时间点内容已缓冲，只读 |

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `destroy` | 销毁当前实例。销毁后该实例将不存在，如需播放需要再次创建 | 1.0.0 | [原子能力说明](inner-audio-context-destroy.md) |
| `offCanplay` | 取消 onCanplay 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-canplay.md) |
| `offEnded` | 取消 onEnded 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-ended.md) |
| `offError` | 取消 onError 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-error.md) |
| `offPause` | 取消 onPause 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-pause.md) |
| `offPlay` | 取消 onPlay 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-play.md) |
| `offSeeked` | 取消 onSeeked 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-seeked.md) |
| `offSeeking` | 取消 onSeeking 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-seeking.md) |
| `offStop` | 取消 onStop 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-stop.md) |
| `offTimeUpdate` | 取消 onTimeUpdate 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-time-update.md) |
| `offWaiting` | 取消 onWaiting 监听的事件 | 1.0.0 | [原子能力说明](inner-audio-context-off-waiting.md) |
| `onCanplay` | 监听音频进入可以播放状态，但不保证后面可以流畅播放 | 1.0.0 | [原子能力说明](inner-audio-context-on-canplay.md) |
| `onEnded` | 监听自然播放结束事件 | 1.0.0 | [原子能力说明](inner-audio-context-on-ended.md) |
| `onError` | 监听音频播放出错事件 | 1.0.0 | [原子能力说明](inner-audio-context-on-error.md) |
| `onPause` | 监听音频暂停事件 | 1.0.0 | [原子能力说明](inner-audio-context-on-pause.md) |
| `onPlay` | 监听音频播放事件 | 1.0.0 | [原子能力说明](inner-audio-context-on-play.md) |
| `onSeeked` | 监听音频完成 seek 操作的事件 | 1.0.0 | [原子能力说明](inner-audio-context-on-seeked.md) |
| `onSeeking` | 监听音频开始进行 seek 操作的事件 | 1.0.0 | [原子能力说明](inner-audio-context-on-seeking.md) |
| `onStop` | 监听音频停止播放事件 | 1.0.0 | [原子能力说明](inner-audio-context-on-stop.md) |
| `onTimeUpdate` | 监听音频进度更新事件 | 1.0.0 | [原子能力说明](inner-audio-context-on-time-update.md) |
| `onWaiting` | 监听音频加载中事件，当音频因为数据不足，需要停下来加载时会触发 | 1.0.0 | [原子能力说明](inner-audio-context-on-waiting.md) |
| `pause` | 暂停播放 | 1.0.0 | [原子能力说明](inner-audio-context-pause.md) |
| `play` | 播放音频 | 1.0.0 | [原子能力说明](inner-audio-context-play.md) |
| `seek` | 跳转到指定位置播放 | 1.0.0 | [原子能力说明](inner-audio-context-seek.md) |
| `stop` | 停止播放 | 1.0.0 | [原子能力说明](inner-audio-context-stop.md) |

## 回调

无元数据。
## 错误码

无元数据。

## 使用限制与排查

- `obeyMuteSwitch` 宿主默认值为 `true`（手机开启静音开关时会无声）；兴趣卡及落地页场景创建 `InnerAudioContext` 时默认显式设置 `audio.obeyMuteSwitch = false`，除非业务明确要求跟随系统静音开关。
- 远程音频 `src` 的域名必须加入小程序的 **request 合法域名**；该校验与 `Taro.request` 使用同一域名配置。未配置时，真机或正式环境可能无法播放。
- `onError` 出现 `internal error: src protocol is invalid` 时，不要只检查协议，也不要直接修改预览环境或 Taro 宿主判断。按顺序检查：
  1. `src` 是否为可访问的完整 `https` URL，签名、鉴权参数和端口是否有效。
  2. 音频域名是否已加入 request 合法域名。
- 排查时必须记录当前 `src` 和完整错误；`Taro.request` 能访问同一地址，不能单独证明音频上下文一定可播放。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/audio/inner-audio-context/overview)

```ts
import Taro from '@tarojs/taro'

type InnerAudioContext = {
  src: string
  autoplay: boolean
  loop: boolean
  obeyMuteSwitch: boolean
  volume: number
  playbackRate: number
  readonly duration: number
  readonly currentTime: number
  readonly paused: boolean
  play: () => void
  pause: () => void
  stop: () => void
  seek: (position: number) => void
  destroy: () => void
  onPlay: (callback: () => void) => void
  onEnded: (callback: () => void) => void
  onError: (callback: (error: unknown) => void) => void
}

type DouyinTaroRuntime = typeof Taro & {
  createInnerAudioContext: () => InnerAudioContext
}
const taroRuntime = Taro as DouyinTaroRuntime

export function createRemoteAudio(src: string) {
  const audio = taroRuntime.createInnerAudioContext()
  audio.autoplay = false
  audio.loop = false
  audio.obeyMuteSwitch = false
  audio.volume = 1
  audio.onPlay(() => {
    console.log('tt.createInnerAudioContext play', { src })
  })
  audio.onEnded(() => {
    console.log('tt.createInnerAudioContext ended', { src })
  })
  audio.onError((error) => {
    console.error('tt.createInnerAudioContext error', { src, error })
  })
  audio.src = src
  return audio
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
