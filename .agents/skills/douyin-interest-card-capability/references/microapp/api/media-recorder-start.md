# tt.MediaRecorder.start

开始录制。录制器启动成功后会调用开发者通过MediaRecorder.onStart()设置的回调。

## 能力信息

- 调用入口：`tt.MediaRecorder.start`
- 调用形式：同步
- 能力分类：`media/canvas-recording/media-recorder`
- 最低基础库：`2.52.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/canvas-recording/media-recorder/media-recorder-start

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `Taro.createMediaRecorder(...) 返回的实例` 取得 `MediaRecorder` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type MediaRecorderInstance = { start: (...args: unknown[]) => unknown }

export function callMediaRecorderStart(
  instance: MediaRecorderInstance,
  ...args: unknown[]
) {
  const result = instance.start(...args)
  console.log('tt.MediaRecorder.start result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
