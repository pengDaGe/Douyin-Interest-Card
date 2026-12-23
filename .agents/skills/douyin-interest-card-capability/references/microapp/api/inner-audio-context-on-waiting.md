# tt.InnerAudioContext.onWaiting

监听音频加载中事件，当音频因为数据不足，需要停下来加载时会触发。

## 能力信息

- 调用入口：`tt.InnerAudioContext.onWaiting`
- 调用形式：同步
- 能力分类：`media/audio/inner-audio-context`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/audio/inner-audio-context/inner-audio-context-on-waiting

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `function` | function/event | 是 | - | 1.0.0 | 监听音频加载中的回调 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/audio/inner-audio-context/inner-audio-context-on-waiting&prevLink=%E6%AD%A4%E5%A4%84%E8%B4%B4%E9%93%BE%E6%8E%A5)

先通过 `Taro.createInnerAudioContext()` 取得 `InnerAudioContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type InnerAudioContextInstance = { onWaiting: (listener: CapabilityListener) => unknown }

export function callInnerAudioContextOnWaiting(
  instance: InnerAudioContextInstance,
  listener: CapabilityListener,
) {
  const result = instance.onWaiting(listener)
  console.log('tt.InnerAudioContext.onWaiting called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
