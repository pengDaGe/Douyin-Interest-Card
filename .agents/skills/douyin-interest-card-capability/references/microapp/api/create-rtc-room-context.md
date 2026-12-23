# tt.createRtcRoomContext

同步 API，创建 RtcRoomContext 实例。需和 rtc-room 配合使用。

## 能力信息

- 调用入口：`tt.createRtcRoomContext`
- 调用形式：同步
- 能力分类：`media/rtc-room`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/rtc-room/tt-create-rtc-room-context

## 使用前检查

- 使用限制：该能力需申请权限使用，满足申请条件后，开发者登录 控制台 ，在小程序应用中筛选“ 能力-直播间基础 ”，申请 RTC 能力，能力使用规范详情查看 RTC能力开通及使用规范 ；申请条件如下：
信用分 >= 90分
服务类目
一级类目
二级类目
三级类目

教育
教育
在线教育

医疗
医疗
公立医疗机构、私立医疗机构、互联网医院

备注：具体开放类目依据后台申请入口显示状态为准，更多类目开放可关注平台公告或进入 rtc官网交流群 咨询。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `params` | object | 是 | - | 2.42.0 | 无 |
| `params.appId` | string | 是 | - | 2.42.0 | 每个应用的唯一标识符，由 RTC 控制台随机生成的。不同的 appId 生成的实例在 RTC 中进行音视频通话完全独立，无法互通。<br>（ https://www.volcengine.com/docs/6348/69865 ） |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `RtcRoomContext` | object | 未标注 | - | 2.42.0 | RtcRoomContext |

## 返回实例：`RtcRoomContext`

### 实例方法

| 方法 | 说明 |
| --- | --- |
| `changeAudioCapture` | 开启关闭音频采集 |
| `changeScreenSubscribeState` | 开启/关闭订阅屏幕流 |
| `changeStreamPublishState` | 开启/关闭发布流 |
| `changeStreamSubscribeState` | 开启/关闭订阅流 |
| `changeUserVisibility` | 设置用户是否对房间内其他用户可见 |
| `changeVideoCapture` | 开启/关闭视频采集 |
| `exitRtcRoom` | 退出（销毁）实时语音通话 |
| `joinRtcRoom` | 加入实时音视频通话房间 |
| `offRoomTokenWillExpire` | 取消监听房间 token 即将过期的回调 |
| `offRtcChatInterrupted` | 取消监听被动断开实时音视频通话事件 |
| `offRtcChatMembersChanged` | 取消监听房间状态变化事件 |
| `offRtcChatSpeakersChanged` | 取消监听实时语音通话成员通话状态变化事件，有成员开始/停止说话时触发回调 |
| `offRtcPublishScreenMembersChanged` | 取消监听实时共享屏幕用户改变事件 |
| `offRtcStateChanged` | 取消监听房间状态变化事件 |
| `offRtcVideoMembersChanged` | 取消监听房间状态变化事件 |
| `onRoomTokenWillExpire` | 监听房间 token 即将过期的回调 |
| `onRtcChatInterrupted` | 监听被动断开实时音视频通话事件 |
| `onRtcChatMembersChanged` | 监听实时语音通话成员在线状态变化事件。有成员加入/退出通话时触发回调 |
| `onRtcChatSpeakersChanged` | 监听实时语音通话成员通话状态变化事件。<br>开启音频采集 并 开启发布流 的房内用户才视为有效语音通话成员。 |
| `onRtcPublishScreenMembersChanged` | 监听实时共享屏幕用户改变事件 |
| `onRtcStateChanged` | 监听实时音视频通话过程状态变化 |
| `onRtcVideoMembersChanged` | 监听实时语音通话成员视频状态变化事件。<br>开启摄像头采集 并 开启发布流 的房内用户才视为有效视频通话成员。 |
| `setAudioPlaybackDevice` | 设置音频播放设备 |
| `setVideoEncoderConfig` | 设置视频发布的最大视频流参数 |
| `switchCamera` | 切换摄像头状态 |
| `updateToken` | 更新房间 token |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 116183 | createRtcRoomContext:fail platform auth deny | 小程序没有调用权限 | 请查看能力对应文档，申请对应的能力白名单 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/iNC8LwBA)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createRtcRoomContext: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateRtcRoomContext(...args: unknown[]) {
  const result = taroRuntime.createRtcRoomContext(...args)
  console.log('tt.createRtcRoomContext result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
