# tt.BackgroundAudioManager.offTimeUpdate

取消监听BackgroundAudioManager.onTimeUpdate绑定的事件处理函数。

## 能力信息

- 调用入口：`tt.BackgroundAudioManager.offTimeUpdate`
- 调用形式：同步
- 能力分类：`media/audio/background-audio-manager`
- 最低基础库：`1.36.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/audio/background-audio-manager/background-audio-manager-off-time-update

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/tt-follow-official-account&codes_select=js,ttml,ttss)

先通过 `Taro.getBackgroundAudioManager()` 取得 `BackgroundAudioManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type BackgroundAudioManagerInstance = { offTimeUpdate: (...args: unknown[]) => unknown }

export function callBackgroundAudioManagerOffTimeUpdate(
  instance: BackgroundAudioManagerInstance,
  ...args: unknown[]
) {
  const result = instance.offTimeUpdate(...args)
  console.log('tt.BackgroundAudioManager.offTimeUpdate result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
