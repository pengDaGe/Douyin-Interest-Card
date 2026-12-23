# tt.prerenderVideo

预渲染视频。用于在视频播放前提前预渲染好视频，从而缩短视频的首帧耗时。小程序全局只会保存一个预渲染的视频，可以先预渲染好接下来需要播放的视频，然后复用预渲染视频进行播放，接着再重新预渲染下一个即将播放的视频，以此类推。需要注意只有创建 video 组件时可以复用预渲染的视频，更新视频资源属性，是无法复用预渲染的视频的。​

## 能力信息

- 调用入口：`tt.prerenderVideo`
- 调用形式：异步
- 能力分类：`media/video`
- 最低基础库：`3.16.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/tt-prerender-video

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `size` | number | 否 | 409600 | 3.16.0 | 预渲染资源大小，单位 byte，取值范围（0，10M]​。默认400*1024​ |
| `src` | string | 是 | - | 3.16.0 | 视频资源地址​ |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.16.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.16.0 | "prerenderVideo:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.16.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.16.0 | "prerenderVideo:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 128205 | prerenderVideo:fail invalid mp id | 当前小程序不允许预渲染 | 检查是否有预渲染权限 |
| 128203 | prerenderVideo:fail unsupported render type | 不支持的同层类型 | ttwebview未就绪,无需关注关注 |
| 128202 | prerenderVideo:fail cancel | 延后执行的预渲染任务被新任务打断 | 预渲染任务被新任务打断，尝试调整预渲染时机 |
| 128207 | prerenderVideo:fail timeout waiting for the current video to start playing | 等待当前视频开始播放超时 | 当前已有起播实例，尝试调整预渲染时机 |
| 128201 | prerenderVideo:fail API permission denied | 关闭预渲染 | 平台关闭预渲染功能，可通过 创建工单 反馈，咨询功能开启计划 |
| 128204 | prerenderVideo:fail it is not a new component | 当前非新组件模式, 不支持旧组件模式 | - |
| 174599 | prerenderVideo:fail the value of params.size should be greater than 0 | 参数错误 | 检查参数 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/video/tt-prerender-video)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  size?: number
  src: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  prerenderVideo: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callPrerenderVideo(options: CapabilityOptions) {
  const result = taroRuntime.prerenderVideo({
    ...options,
    success: (value) => {
      console.log('tt.prerenderVideo success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.prerenderVideo fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.prerenderVideo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
