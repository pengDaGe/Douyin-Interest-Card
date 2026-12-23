# tt.InnerAudioContext.onTimeUpdate

监听音频进度更新事件。

## 能力信息

- 调用入口：`tt.InnerAudioContext.onTimeUpdate`
- 调用形式：同步
- 能力分类：`media/audio/inner-audio-context`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/audio/inner-audio-context/inner-audio-context-on-time-update

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `Taro.createInnerAudioContext()` 取得 `InnerAudioContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type InnerAudioContextInstance = { onTimeUpdate: (...args: unknown[]) => unknown }

export function callInnerAudioContextOnTimeUpdate(
  instance: InnerAudioContextInstance,
  ...args: unknown[]
) {
  const result = instance.onTimeUpdate(...args)
  console.log('tt.InnerAudioContext.onTimeUpdate result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
