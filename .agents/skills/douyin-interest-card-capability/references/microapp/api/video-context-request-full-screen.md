# tt.VideoContext.requestFullScreen

进入全屏。

## 能力信息

- 调用入口：`tt.VideoContext.requestFullScreen`
- 调用形式：同步
- 能力分类：`media/video/video-context`
- 最低基础库：`1.18.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/video-context/video-context-request-full-screen

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `options` | object | 否 | - | 1.18.0 | 无 |
| `options.direction` | enum | 否 | - | 1.18.0 | 用来控制进入全屏时画面朝向 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRq8uJ3)

先通过 `Taro.createVideoContext(componentId)` 取得 `VideoContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  options?: Record<string, unknown>
  [key: string]: unknown
}

type VideoContextInstance = {
  requestFullScreen: (options: CapabilityOptions) => unknown
}

export function callVideoContextRequestFullScreen(
  instance: VideoContextInstance,
  options: CapabilityOptions,
) {
  const result = instance.requestFullScreen({
    ...options,
  })
  console.log('tt.VideoContext.requestFullScreen return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
