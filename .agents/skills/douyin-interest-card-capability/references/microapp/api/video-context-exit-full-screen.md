# tt.VideoContext.exitFullScreen

退出全屏。

## 能力信息

- 调用入口：`tt.VideoContext.exitFullScreen`
- 调用形式：同步
- 能力分类：`media/video/video-context`
- 最低基础库：`1.18.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/video-context/video-context-exit-full-screen

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/video-context-exit-full-screen)

先通过 `Taro.createVideoContext(componentId)` 取得 `VideoContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type VideoContextInstance = { exitFullScreen: (...args: unknown[]) => unknown }

export function callVideoContextExitFullScreen(
  instance: VideoContextInstance,
  ...args: unknown[]
) {
  const result = instance.exitFullScreen(...args)
  console.log('tt.VideoContext.exitFullScreen result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
