# tt.InnerAudioContext.onCanplay

监听音频进入可播放状态，但不保证后面可以流畅播放。

## 能力信息

- 调用入口：`tt.InnerAudioContext.onCanplay`
- 调用形式：同步
- 能力分类：`media/audio/inner-audio-context`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/audio/inner-audio-context/inner-audio-context-on-canplay

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.0.0 | 监听音频进入可播放状态的回调 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.91&entry=pages/API/inner-audio-context-on-canplay&codes_select=js,ttml,ttss)

先通过 `Taro.createInnerAudioContext()` 取得 `InnerAudioContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type InnerAudioContextInstance = { onCanplay: (listener: CapabilityListener) => unknown }

export function callInnerAudioContextOnCanplay(
  instance: InnerAudioContextInstance,
  listener: CapabilityListener,
) {
  const result = instance.onCanplay(listener)
  console.log('tt.InnerAudioContext.onCanplay called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
