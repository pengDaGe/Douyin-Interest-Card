# tt.BackgroundAudioManager.onNext

监听用户在系统音乐播放面板点击下一曲事件（暂仅支持 iOS）。

## 能力信息

- 调用入口：`tt.BackgroundAudioManager.onNext`
- 调用形式：同步
- 能力分类：`media/audio/background-audio-manager`
- 最低基础库：`1.36.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/audio/background-audio-manager/background-audio-manager-on-next

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.36.0 | 监听用户在系统音乐播放面板点击下一曲事件触发的回调函数 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/background-audio-manager-on-next)

先通过 `Taro.getBackgroundAudioManager()` 取得 `BackgroundAudioManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type BackgroundAudioManagerInstance = { onNext: (listener: CapabilityListener) => unknown }

export function callBackgroundAudioManagerOnNext(
  instance: BackgroundAudioManagerInstance,
  listener: CapabilityListener,
) {
  const result = instance.onNext(listener)
  console.log('tt.BackgroundAudioManager.onNext called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
