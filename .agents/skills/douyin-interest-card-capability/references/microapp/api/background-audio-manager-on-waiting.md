# tt.BackgroundAudioManager.onWaiting

监听加载中事件，当音频因为数据不足，需要停下来加载时会触发，音频开始播放后需要停下来加载资源时也会触发，此时首先会暂停播放，待资源加载完成后继续播放。

## 能力信息

- 调用入口：`tt.BackgroundAudioManager.onWaiting`
- 调用形式：同步
- 能力分类：`media/audio/background-audio-manager`
- 最低基础库：`1.36.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/audio/background-audio-manager/background-audio-manager-on-waiting

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.36.0 | 监听加载中事件触发的回调函数 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/background-audio-manager-on-waiting)

先通过 `Taro.getBackgroundAudioManager()` 取得 `BackgroundAudioManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type BackgroundAudioManagerInstance = { onWaiting: (listener: CapabilityListener) => unknown }

export function callBackgroundAudioManagerOnWaiting(
  instance: BackgroundAudioManagerInstance,
  listener: CapabilityListener,
) {
  const result = instance.onWaiting(listener)
  console.log('tt.BackgroundAudioManager.onWaiting called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
