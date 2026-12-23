# tt.VideoContext.getMediaVolume

获取音量。

## 能力信息

- 调用入口：`tt.VideoContext.getMediaVolume`
- 调用形式：异步
- 能力分类：`media/video/video-context`
- 最低基础库：`2.65.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/video-context/video-context-get-media-volume

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.65.0 | 无 |
| `res.value` | number | 未标注 | - | 2.65.0 | 当前的音量，精度到小数点后 1 位 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.65.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 2.65.0 | "getMediaVolume:fail" + 详细错误信息 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRq8K3Y)

先通过 `Taro.createVideoContext(componentId)` 取得 `VideoContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type VideoContextInstance = {
  getMediaVolume: (options: CapabilityOptions) => unknown
}

export function callVideoContextGetMediaVolume(
  instance: VideoContextInstance,
  options: CapabilityOptions,
) {
  const result = instance.getMediaVolume({
    ...options,
    success: (value) => {
      console.log('tt.VideoContext.getMediaVolume success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.VideoContext.getMediaVolume fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.VideoContext.getMediaVolume return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
