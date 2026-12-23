# tt.createLivePlayerContext

根据  组件 id 创建可以控制组件的上下文 LivePlayerContext 对象。

## 能力信息

- 调用入口：`tt.createLivePlayerContext`
- 调用形式：同步
- 能力分类：`media/video`
- 最低基础库：`1.38.1`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/tt-create-live-player-context

## 使用前检查

- 前置条件：该能力需申请权限使用，满足申请条件后，开发者登录 控制台 ，在小程序应用中筛选“ 能力-直播间基础 ”，申请 直播组件 能力，能力使用规范详情查看 直播组件能力开通及使用规范 ；申请条件如下：
信用分 >= 90分
服务类目
一级类目
二级类目
三级类目

教育
教育
在线教育

汽车
汽车
车展服务、汽车经销商/4s店、汽车厂商/下属子（分）公司、二手车

备注：具体开放类目依据后台申请入口显示状态为准，更多类目开放可关注平台公告。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `id` | string | 是 | - | 1.38.1 | 组件的 id |
| `component` | object | 否 | - | 1.38.1 | 在自定义组件下，当前组件实例的 this，以操作组件内 组件 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `LivePlayerContext` | object | 未标注 | - | 1.38.1 | LivePlayerContext |

## 返回实例：`LivePlayerContext`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `exitFullScreen` | 退出全屏 | 1.38.1 | [原子能力说明](live-player-context-exit-full-screen.md) |
| `mute` | 静音 | 1.38.1 | [原子能力说明](live-player-context-mute.md) |
| `pause` | 暂停，效果同 stop | 1.38.1 | [原子能力说明](live-player-context-pause.md) |
| `play` | 播放 | 1.38.1 | [原子能力说明](live-player-context-play.md) |
| `requestFullScreen` | 进入全屏 | 1.38.1 | [原子能力说明](live-player-context-request-full-screen.md) |
| `resume` | 继续播放，效果同 play | 1.38.1 | [原子能力说明](live-player-context-resume.md) |
| `setWaterMark` | 设置水印 | 2.48.0 | [原子能力说明](live-player-context-set-water-mark.md) |
| `stop` | 停止 | 1.38.1 | [原子能力说明](live-player-context-stop.md) |
| `unmute` | 取消静音 | 1.38.1 | [原子能力说明](live-player-context-unmute.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/video/tt-create-live-player-context&prevLink=https://developer.open-douyin.com/ide/minicode/eXf1w9u)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createLivePlayerContext: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateLivePlayerContext(...args: unknown[]) {
  const result = taroRuntime.createLivePlayerContext(...args)
  console.log('tt.createLivePlayerContext result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
