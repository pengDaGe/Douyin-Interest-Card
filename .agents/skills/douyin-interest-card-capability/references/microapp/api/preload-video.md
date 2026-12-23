# tt.preloadVideo

创建视频预加载任务。预加载成功后的视频资源生效区间为整个小程序。

## 能力信息

- 调用入口：`tt.preloadVideo`
- 调用形式：异步
- 能力分类：`media/video`
- 最低基础库：`2.8.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/tt-preload-video

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | 是 | - | 2.8.0 | 视频资源地址 |
| `size` | number | 否 | 819200 | 2.8.0 | 预加载大小，单位 Byte，取值范围 0 ～ 1M。默认值为800*1024 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `PreloadVideoTask` | object | 未标注 | - | 2.8.0 | PreloadVideoTask |

## 返回实例：`PreloadVideoTask`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `abort` | 中断视频预加载任务 | 2.8.0 | [原子能力说明](preload-video-task-abort.md) |

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.8.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.8.0 | "preloadVideo:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.8.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.8.0 | "preloadVideo:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 122306 | the resource of video cannot be empty | 参数错误 | 检查参数 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/video/tt-preload-video&prevLink=https://developer.open-douyin.com/ide/minicode/ekEBFVW)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  src: string
  size?: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  preloadVideo: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callPreloadVideo(options: CapabilityOptions) {
  const result = taroRuntime.preloadVideo({
    ...options,
    success: (value) => {
      console.log('tt.preloadVideo success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.preloadVideo fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.preloadVideo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
