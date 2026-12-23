# tt.LivePlayerContext.resume

继续播放直播内容。

## 能力信息

- 调用入口：`tt.LivePlayerContext.resume`
- 调用形式：同步
- 能力分类：`media/video/live-player-context`
- 最低基础库：`1.38.1`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/live-player-context/live-player-context-resume

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/video/live-player-context/live-player-context-resume&prevLink=%E6%AD%A4%E5%A4%84%E8%B4%B4%E9%93%BE%E6%8E%A5)

先通过 `Taro.createLivePlayerContext(componentId)` 取得 `LivePlayerContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type LivePlayerContextInstance = { resume: (...args: unknown[]) => unknown }

export function callLivePlayerContextResume(
  instance: LivePlayerContextInstance,
  ...args: unknown[]
) {
  const result = instance.resume(...args)
  console.log('tt.LivePlayerContext.resume result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
