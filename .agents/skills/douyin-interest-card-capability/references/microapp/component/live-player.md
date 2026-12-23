# live-player

实时视频播放器，使用 live-player 组件能力需要先申请白名单。 live-player 组件还提供丰富的 api， 来控制实时视频的播放、暂停、全屏等，详请见 tt.createLivePlayerContext 。

## 能力信息

- 原生标签：`<live-player>`
- 能力分类：`media-component`
- 最低基础库：`1.44.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/media-component/live-player

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | 是 | 无 | 1.44.0 | 视频地址。目前支持 flv、rtmp 和 hls，支持跨域。 |
| `autoplay` | boolean | 否 | false | 1.44.0 | 是否自动播放 |
| `muted` | boolean | 否 | false | 1.44.0 | 是否静音 |
| `orientation` | enum | 否 | vertical | 1.44.0 | 画面朝向，vertical 为竖直，horizontal 为水平，详情见 orientation 的合法值 。 |
| `object-fit` | enum | 否 | contain | 1.44.0 | 填充模式，可选值有 contain，fillCrop，详情见 object-fit 的合法值 。 |
| `signature` | unknown | 否 | 无 | 2.48.0 | 设置署名水印，属性说明详见 Signature 类型说明 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindstatechange` | function/event | 否 | 无 | 1.44.0 | 播放状态变化事件，detail = {code}，code 取值见 状态码 |
| `bindfullscreenchange` | function/event | 否 | 无 | 1.44.0 | 全屏变化事件，detail = {direction, fullScreen}。 |
| `binderror` | function/event | 否 | 无 | 1.44.0 | 播放错误事件 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 151601 | error code = -499897, info = 未能完成操作。（TTPlayerErrorDomain错误-499897。） | http 403错误 禁止访问 | 建议更换视频网址 |
| 151602 | error code = -100009, info = Stream dry up. | 直播流结束或者断流 | 建议更换视频网址 |
| 151603 | error code = -499793, info = 未能完成操作。（TTPlayerErrorDomain错误-499793。） | socket接收数据超时 | 建议更换视频网址 |
| 151606 | error code = -100014, info = Retry failed. | 重试失败 | 建议更换视频网址 |
| 151650 | Android: error code = xxx，info = player on errorIos：error code = -499978, info = 未能完成操作。（TTPlayerErrorDomain错误-499978。） | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 151651 | MEDIA_ERR_SRC_NOT_SUPPORTED | 不支持的src类型 | 仅支持http、rtmp协议 |
| 151683 | platform auth deny | 无使用权限 | 请登录控制台，在小程序应用中筛选“能力-互动能力-小程序直播”，申请直播组件能力 |

## Taro 代码示例

```tsx
import { LivePlayer } from '@tarojs/components'

type DemoProps = { src: string }

const handleEvent = (event: { detail?: unknown }) => {
  console.log('live-player event', event.detail)
}

export default function LivePlayerDemo({ src }: DemoProps) {
  return <LivePlayer src={src} autoplay onError={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
