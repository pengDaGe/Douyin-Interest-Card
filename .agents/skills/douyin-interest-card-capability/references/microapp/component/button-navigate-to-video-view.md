# button-navigateToVideoView

通过 Button 跳转到抖音视频播放页。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="navigateToVideoView"`
- 能力分类：`open-capacity`
- 最低基础库：`2.92.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-navigate-to-video-view

## 使用前检查

- 使用限制：dataVideoType=task 需要为对应抖音号申请短视频自主挂载能力。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | navigateToVideoView | 2.92.0 | 固定为 navigateToVideoView。 |
| `dataVideoId` | string | 否 | - | 2.92.0 | 目标视频 id。 |
| `dataVideoType` | 'share' \| 'task' | 否 | share | 2.96.0 | 公开视频使用 share；互动营销任务视频使用 task。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onNavigateToVideoView` | function/event | 否 | - | 2.92.0 | 跳转结果事件；event.detail 包含 errMsg 和 errNo。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 20000 | invalid params %s, code=%s | 开发者参数错误。 | 检查 dataVideoId 和 dataVideoType。 |
| 10401 | host cannot open schema / internal error | 打开 schema 失败或内部错误。 | 记录完整错误并提供降级路径。 |
| 10301 | feature is not supported in app | 宿主未实现。 | 提示用户升级客户端或提供降级路径。 |
| 21508 | the video id not support | 抖音号未开通对应能力。 | 在关联设置中为抖音号开通能力。 |
| 21509 | the video id invalid | 视频不存在或已删除。 | 更换有效视频 id。 |

## 使用限制

- 只能通过 `Button openType="navigateToVideoView"` 调起视频播放页，不要改写为同名 JSAPI。
- H5 不支持该原生能力；需要隐藏入口或提供明确的降级路径。

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type OpenTypeEvent = { detail?: { errMsg?: string; errNo?: number } }

export default function NavigateToVideoButton({ videoId }: { videoId: string }) {
  const handleResult = (event: OpenTypeEvent) => {
    if (event.detail?.errNo) {
      console.error('打开视频播放页失败', event.detail)
      return
    }
    console.log('打开视频播放页成功', event.detail)
  }

  return (
    <Button
      openType='navigateToVideoView'
      dataVideoId={videoId}
      dataVideoType='share'
      onNavigateToVideoView={handleResult}
    >
      打开视频
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
