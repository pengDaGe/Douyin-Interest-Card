# video

视频组件，相关 API 请参考 tt.createVideoContext 。Codelab 教程请参考 video视频组件的正确使用姿势 。

## 能力信息

- Taro 组件：`Video`
- 能力分类：`media-component`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/media-component/video

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Video`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- 视频设置明确宽高，通过播放、暂停、进度、跳转播放位置完成、静音变化和错误事件更新 UI。

- 基础库 4.28.0 及以上时，OpenCard `Video` 与普通小程序表现一致，对应抖音 40.2.0；4.28.0 以下存在属性和事件差异。
- 当前 OpenCard 的可用范围以下方“OpenCard 可用属性”和“OpenCard 可用事件”为准。属性范围不包含：`loop`、`controls`、`vslideGesture`、`vslideGestureInFullscreen`、`enableProgressGesture`、`enablePlayGesture`、`enablePlayInBackground`、`showMuteBtn`、`showPlaybackRateBtn`、`showScreenLockButton`、`showCastingButton`、`showProgress`、`showBottomProgress`、`playbackRateList`、`direction`、`signature`、`definition`、`posterSize`、`durationLimit`、`encryptedToken`、`enableDarkWaterMark`。
- 事件范围不包含：`onWaiting`、`onLoadedMetadata`、`onControlTap`、`onEnterBackground`、`onCloseBackground`、`onLeaveBackground`、`onControlsToggle`、`onPlaybackRateListChange`。
- 封面和视频使用稳定 URL 或项目静态资源，关键首屏内容使用可持续访问的资源地址。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | 否 | 无 | 1.0.0 | 视频资源地址，使用 `https://`、`ttfile://` 或 `file://` 资源，并根据目标宿主选择受支持的视频格式。 |
| `autoplay` | boolean | 否 | false | 1.0.0 | 是否自动播放。 |
| `poster` | string | 否 | 无 | 1.0.0 | 视频封面的图片网络资源地址。 |
| `showFullscreenBtn` | boolean | 否 | true | 1.47.0 | 是否显示全屏按钮。 |
| `showPlayBtn` | boolean | 否 | true | 1.47.0 | 是否显示控制栏的播放、暂停和重播按钮。 |
| `objectFit` | enum | 否 | contain | 1.47.0 | 当视频大小与 video 容器大小不一致时，视频的表现形式。 contain（包含）<br>fill（填充）<br>cover（覆盖） |
| `playBtnPosition` | enum | 否 | center | 1.47.0 | 播放按钮位置：`center`（视频中间）或 `bottom`（控制条上）。 |
| `muted` | boolean | 否 | false | 2.4.0 | 是否静音播放。 |
| `initialTime` | number | 否 | 0 | 2.80.0 | 指定视频的初始播放位置。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onPlay` | function/event | 否 | 无 | 1.0.0 | 当开始播放时触发 play 事件。 |
| `onPause` | function/event | 否 | 无 | 1.0.0 | 当暂停播放时触发 pause 事件。 |
| `onEnded` | function/event | 否 | 无 | 1.0.0 | 当播放到末尾时触发 ended 事件。 |
| `onError` | function/event | 否 | 无 | 1.0.0 | 视频播放出错时触发 error 事件。 |
| `onTimeUpdate` | function/event | 否 | 无 | 1.18.0 | 播放进度变化时触发，返回当前播放时间点及视频总时长，单位：秒(s)。event.detail = { currentTime, duration }。 |
| `onSeekComplete` | function/event | 否 | 无 | 2.11.0 | seek 完成时触发，`event.detail = { position }`。 |
| `onMuteChange` | function/event | 否 | 无 | 2.11.0 | 静音状态改变完成时触发，`event.detail = { isMuted }`。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 137909 | error code = -9999 或 domain:kTTVideoErrorDomainFetchingInfo, code:-9999 | 应用层传给点播SDK的URL参数为空或类型错误 | 建议检查api参数 |
| 137904 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-1414092869 | 用户中断，用户退出播放或seek | 用户中断，用户退出播放或seek |
| 137907 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-5 | 内部错误(EIO)/起播阶段的网络错误 | 建议更换视频网址，或查看是否为用户网络差 |
| 137906 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-499896 | 404，找不到，一般是流结束已久，url失效 | 建议更换视频网址 |
| 137901 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-101, internalCode:0, description: | 视频云错误调用播放器prepare失败 ffmpeg STREAM ioctl timeout | 收到该错误码上报，需要再结合日志做进一步归因。 |
| 137905 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-499897 | 403，禁止访问 | 建议更换视频网址 |
| 137902 | domain:kTTVideoErrorDomainFetchingInfo, code:-9994 | http请求返回code不是200或请求play接口失败，常见于网络差的情况 | 检查网络 |
| 137903 | error code = -499793 | TCP请求网络超时 | 建议更换视频网址，或查看是否为用户网络差 |
| 137908 | error code = -499894 | HTTP_OTHER_4xx | 建议更换视频网址 |
| 137910 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-113 | 播放器dns解析错误 | 建议更换视频网址 |
| 137911 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-499745 | 数据源异常。ffmpeg错误码，数据无效 | 实际错误码为ffmpeg：1094995529 建议排查CDN、视频转码、视频源 |
| 137912 | error code = -499899 | 400 ，请求出错 | 建议更换视频网址 |
| 137913 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-13 | linux系统错误码Permission denied | - |
| 137914 | error code = -1003 | 视频云内部错误 | - |
| 137915 | error code = -1009 | 无可用域名调度 | - |
| 137916 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-1094995529 | 数据源异常。ffmpeg错误码，数据无效 | 排查CDN问题、视频转码、视频源问题 |
| 137917 | error code = -1020 | 签名已过期，请重新生成签名串 | - |
| 137918 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-111 | 响应reponse为空 | - |
| 137919 | error code = -499982 | 播放器内部卡顿超时，大多是网络原因 | 建议先检查网络环境，仍无效则重起播放器 |
| 137920 | error code = -1001 | 请求超时 | - |
| 137921 | error code = -499975 | 网络错误，连接失败 | 建议更换视频网址，或查看是否为用户网络差 |
| 137922 | error code = -499799 | tcp层解析域名失败 | 建议更换视频网址 |
| 137923 | error code = -9996 | 服务端返回status状态不对，或返回的url为空，或视频文件无法下载 | 建议更换视频网址，或查看是否为用户网络差 |
| 137924 | error code = -499893 | http 5xx服务器错误 | 建议更换视频网址，或查看是否为用户网络差 |
| 137926 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-2 | 用户主动离开 | 无需处理 |
| 137927 | error code = -1 | 用户主动离开 | 无需处理 |
| 137930 | error code = -499960 | 视频数据有错 | 建议更换视频网址，或检查视频文件是否有错误 |
| 137931 | error code = -499798 | tcp层解析域名超时 | 建议更换视频网址 |
| 137932 | error code = -499981 | 打开解码器失败 | 检查是否为支持的视频格式，或者视频文件是否有错误 |
| 137950 | domain:kTTVideoErrorDomainVideoOwnPlayer, code:-499963 ；error code = -9996; .... | 其他视频云/西瓜视频播放错误码 | - |

## Taro 代码示例

`videoUrl` 和 `posterUrl` 使用业务接口返回的稳定资源地址。

```tsx
import { Video } from '@tarojs/components';

type VideoProps = { videoUrl: string; posterUrl: string };

export default function VideoDemo({ videoUrl, posterUrl }: VideoProps) {
  return (
    <Video
      className='card-video'
      src={videoUrl}
      poster={posterUrl}
      muted
      objectFit='cover'
      onPlay={(event) => console.log('video play', event.detail)}
      onPause={(event) => console.log('video pause', event.detail)}
      onTimeUpdate={(event) => console.log('video progress', event.detail)}
      onError={(event) => console.error('video error', event.detail)}
    />
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
