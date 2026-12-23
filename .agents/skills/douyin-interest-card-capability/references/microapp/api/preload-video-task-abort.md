# tt.PreloadVideoTask.abort

中断视频预加载任务。预加载成功后执行该操作不生效。

## 能力信息

- 调用入口：`tt.PreloadVideoTask.abort`
- 调用形式：同步
- 能力分类：`media/video/preload-video-task`
- 最低基础库：`2.8.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/preload-video-task/preload-video-task-abort

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/video/preload-video-task/preload-video-task-abort&prevLink=https://developer.open-douyin.com/ide/minicode/ekEBFVW)

先通过 `Taro.preloadVideo(...) 返回的任务` 取得 `PreloadVideoTask` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type PreloadVideoTaskInstance = { abort: (...args: unknown[]) => unknown }

export function callPreloadVideoTaskAbort(
  instance: PreloadVideoTaskInstance,
  ...args: unknown[]
) {
  const result = instance.abort(...args)
  console.log('tt.PreloadVideoTask.abort result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
