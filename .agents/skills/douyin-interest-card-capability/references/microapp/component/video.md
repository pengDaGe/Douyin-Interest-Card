# video

视频组件，相关 API 请参考 tt.createVideoContext 。Codelab 教程请参考 video视频组件的正确使用姿势 。

## 能力信息

- 原生标签：`<video>`
- 能力分类：`media-component`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/media-component/video

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | 否 | 无 | 1.0.0 | 要播放的视频资源地址。需要保证 src 和 definition 中有一个为必填，若同时设置了 src 和 definition，definition 优先级高于 src；<br>更新 src 时，会对 src 做校验，需要保证设置的 src 以 'https://'、'ttfile://' 或 'file://' 开头，否则更新 src 会失败；<br>不同的 APP 宿主以及不同的系统对视频格式的支持程度是不一样，请参考文档中支持格式；<br>m3u8 格式视频不支持 EXT-X-DISCONTINUITY 标签。 |
| `autoplay` | boolean | 否 | false | 1.0.0 | 是否自动播放。 |
| `poster` | string | 否 | 无 | 1.0.0 | 视频封面的图片网络资源地址。 |
| `loop` | boolean | 否 | false | 1.47.0 | 是否循环播放。 |
| `show-fullscreen-btn` | boolean | 否 | true | 1.47.0 | 是否显示全屏按钮。 |
| `show-play-btn` | boolean | 否 | true | 1.47.0 | 是否显示播放、暂停、重播按钮，不包括视频封面的播放按钮。 |
| `controls` | boolean | 否 | true | 1.47.0 | 是否显示全部播放控件。 |
| `object-fit` | enum | 否 | contain | 1.47.0 | 当视频大小与 video 容器大小不一致时，视频的表现形式。 contain（包含）<br>fill（填充）<br>cover（覆盖） |
| `play-btn-position` | enum | 否 | center | 1.47.0 | 播放按钮的位置。 center（视频中间）<br>bottom（控制条上） |
| `vslide-gesture` | boolean | 否 | false | 2.3.0 | 在非全屏模式下，是否开启亮度与音量调节手势，开启后表现详见 手势响应-亮度与音量 。 |
| `vslide-gesture-in-fullscreen` | boolean | 否 | true | 2.3.0 | 在全屏模式下，是否开启亮度与音量调节手势，开启后表现详见 手势响应-亮度与音量 。 |
| `enable-progress-gesture` | boolean | 否 | false | 2.3.0 | 是否开启控制进度的手势，开启后表现详见 手势响应-播放进度 。 |
| `enable-play-gesture` | boolean | 否 | false | 2.3.0 | 是否开启播放手势，即双击切换播放/暂停。 |
| `muted` | boolean | 否 | false | 2.4.0 | 是否静音播放。 |
| `show-mute-btn` | boolean | 否 | false | 2.4.0 | 是否显示静音控件，仅在全屏时显示。 |
| `show-playback-rate-btn` | boolean | 否 | false | 2.5.0 | 是否显示倍速控件，仅在全屏时显示。点击倍速控件后可选择倍速，可选值： 0.75/1.0/1.25/1.5/2。 |
| `direction` | enum | 否 | -90 | 2.13.0 | 设置全屏时视频的方向。 |
| `enable-play-in-background` | boolean | 否 | false | 2.16.0 | video 播放时宿主退出后台后开启小窗播放，iOS 14 及以上版本支持。开启时首次退出后台后给予弹窗提示用户授权，授权完成后可以到小程序「设置」中重设。支持场景见 后台小窗播放 。 |
| `signature` | Signature | 否 | 无 | 2.48.0 | 设置署名水印。 |
| `initial-time` | number | 否 | 0 | 2.80.0 | 指定视频的初始播放位置。 |
| `show-screen-lock-button` | boolean | 否 | false | 2.80.0 | 是否展示锁屏按钮，仅在全屏时展示，锁屏后会锁定播控/手势的操作。 |
| `definition` | Definition | 否 | 无 | 2.80.0 | 清晰度，设置清晰度列表和默认播放的清晰度。切换清晰度按钮仅在全屏时展示，属性说明详见 文档下面的 Definition 类型说明。需要保证 src 和 definition 中有一个为必填，若同时设置了 src 和 definition，definition 优先级高于 src。 |
| `show-progress` | boolean | 否 | true | 2.90.0 | 是否展示中间的播放进度条。 |
| `show-bottom-progress` | boolean | 否 | true | 2.90.0 | 是否展示底部的播放进度条。 |
| `poster-size` | string | 否 | contain | 2.90.0 | 视频的封面图片大小与 video 容器大小不一致时，封面图片的表现形式。 contain（包含）<br>fill（填充）<br>cover（覆盖） |
| `duration-limit` | number | 否 | - | 2.90.0 | 限制视频的最大可播放时长，用于试看等场景。 |
| `enable-dark-water-mark` | boolean | 否 | false | 2.98.0 | 是否开启界面暗水印功能，用于视频防盗录场景。暗水印解码效果需要根据实际情况而定。小程序使用了暗水印能力后出现的盗录场景，可以拉客服咨询。 |
| `encrypted-token` | string | 否 | 无 | 2.98.0 | 对视频内容的传输过程进行加密，通过 encrypted-token 设置通用加密（CENC）的解密 key，加密流程见 FFmpeg通用加密 ，IDE 暂不支持。 |
| `show-casting-button` | boolean | 否 | false | 3.2.0 | 是否显示投屏按钮/菜单，仅在全屏时展示（当前仅支持 Android，iOS 敬请期待）。 |
| `playback-rate-list` | array | 否 | [0.75,1.0,1.25,1.5,2.0] | 1.0.0 | 配置5个需要展示和可通过API切换的倍速选项。选项数量必须为5个，必选倍速1.0, 2.0，无重复取值，且取值都在合法值之列：0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2, 2.5, 2.75, 3.0。 |
| `bindplaybackratelistchange.params` | object | 否 | - | 1.0.0 | 参数信息 |
| `bindplaybackratelistchange.params.playbackRateList` | array | 否 | - | 1.0.0 | 最终被设置到界面上的 playbackRateList |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindplay` | function/event | 否 | 无 | 1.0.0 | 当开始播放时触发 play 事件。 |
| `bindpause` | function/event | 否 | 无 | 1.0.0 | 当暂停播放时触发 pause 事件。 |
| `bindended` | function/event | 否 | 无 | 1.0.0 | 当播放到末尾时触发 ended 事件。 |
| `binderror` | function/event | 否 | 无 | 1.0.0 | 视频播放出错时触发 error 事件。 |
| `bindtimeupdate` | function/event | 否 | 无 | 1.18.0 | 播放进度变化时触发，返回当前播放时间点及视频总时长，单位：秒(s)。event.detail = { currentTime, duration }。 |
| `bindprogress` | function/event | 否 | 无 | 2.65.0 | 视频缓冲进度更新时触发，event.detail = { buffered }。其中 buffered 是百分比，取值是 [0, 100] 中的整数，如 buffered 为 50 表示当前视频缓冲了 50%。 |
| `bindfullscreenchange` | function/event | 否 | 无 | 1.18.0 | 视频进入和退出全屏时触发，event.detail = { fullScreen, direction}，其中 direction 仅在 fullScreen 字段为 true 时存在，有效值为 vertical 或 horizontal。 |
| `bindcontrolstoggle` | function/event | 否 | 无 | 2.90.0 | 切换播放控件显示/隐藏时触发。event.detail = { show }。 |
| `bindwaiting` | function/event | 否 | 无 | 1.47.0 | 视频出现缓冲时触发。 |
| `bindloadedmetadata` | function/event | 否 | 无 | 1.90.0 | 视频元数据加载完成时触发。event.detail = {width, height, duration}。 |
| `bindseekcomplete` | function/event | 否 | 无 | 2.11.0 | seek 完成时触发。返回 seek 完成后的播放时间点，单位：秒(s)。event.detail={position}。 |
| `bindplaybackratechange` | function/event | 否 | 无 | 2.11.0 | 视频倍速改变完成时触发。返回改变后的倍速值。event.detail={playbackRate}。 |
| `bindmutechange` | function/event | 否 | 无 | 2.11.0 | 静音状态改变完成时触发。返回当前是否静音。event.detail={isMuted}。 |
| `bindcontroltap` | function/event | 否 | 无 | 2.11.0 | 点击控件时触发。返回当前点击的控件类型。event.detail={controlType}，取值见表 controlType 的合法值 。 |
| `bindenterbackground` | function/event | 否 | 无 | 2.16.0 | 进入小窗播放时触发。 |
| `bindclosebackground` | function/event | 否 | 无 | 2.16.0 | 关闭小窗播放时触发。 |
| `bindleavebackground` | function/event | 否 | 无 | 2.16.0 | 离开小窗进入 app 事件时触发。 |
| `bindplaybackratelistchange` | function/event | 否 | - | 1.0.0 | 当传入的 playback-rate-list 属性被修改时触发。<br>不管设置成功还是失败，都预期返回一个最终被设置到界面上的 playbackRateList。 |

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

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.133&entry=pages/component/video&codes_select=ttml,ttss,js)

```tsx
import { Video } from '@tarojs/components'

type DemoProps = { src: string }

const handleEvent = (event: { detail?: unknown }) => {
  console.log('video event', event.detail)
}

export default function VideoDemo({ src }: DemoProps) {
  return <Video src={src} controls onError={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
