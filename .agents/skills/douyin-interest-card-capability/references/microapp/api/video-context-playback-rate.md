# tt.VideoContext.playbackRate

设置倍速播放。

## 能力信息

- 调用入口：`tt.VideoContext.playbackRate`
- 调用形式：同步
- 能力分类：`media/video/video-context`
- 最低基础库：`2.65.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/video-context/video-context-playback-rate

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `rate` | enum | 是 | - | 2.65.0 | 设置倍速播放。所有可选值（根据实际配置会有所不同）：0.25、0.5、0.75、1.0、1.25、1.5、1.75、2、2.5、2.75、3.0，当设置了对应 video 组件的 playbackratelist 时，该校验列表将动态由组件配置列表所决定。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 157699 | VideoContext.playbackRate:fail expect inputs[0] to be one of 0.75, 1, 1.25, 1.5, 2, but got xxx | 参数错误 | 检查入参 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.157&codes_select=js,ttml,ttss&entry=pages/API/video-context-playback-rate)

先通过 `Taro.createVideoContext(componentId)` 取得 `VideoContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  rate: "2" | "1" | "0.75" | "1.25" | "1.5"
  [key: string]: unknown
}

type VideoContextInstance = {
  playbackRate: (options: CapabilityOptions) => unknown
}

export function callVideoContextPlaybackRate(
  instance: VideoContextInstance,
  options: CapabilityOptions,
) {
  const result = instance.playbackRate({
    ...options,
  })
  console.log('tt.VideoContext.playbackRate return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
