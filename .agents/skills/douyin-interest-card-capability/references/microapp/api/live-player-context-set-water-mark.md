# tt.LivePlayerContext.setWaterMark

设置普通水印，目前仅抖音支持，展示的水印内容为抖音 id，水印会铺满整个直播容器。

## 能力信息

- 调用入口：`tt.LivePlayerContext.setWaterMark`
- 调用形式：异步
- 能力分类：`media/video/live-player-context`
- 最低基础库：`2.48.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/video/live-player-context/live-player-context-set-water-mark

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `enable` | boolean | 否 | true | 2.48.0 | 是否显示水印 |
| `color` | string | 否 | #FFFFFF33 | 2.48.0 | 水印颜色，只支持 HEX 格式 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.48.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.48.0 | "LivePlayerContext.setWaterMark:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.48.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.48.0 | "LivePlayerContext.setWaterMark:fail" + 详细错误信息 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/video/live-player-context/live-player-context-set-water-mark&prevLink=此处贴链接)

先通过 `Taro.createLivePlayerContext(componentId)` 取得 `LivePlayerContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  enable?: boolean
  color?: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type LivePlayerContextInstance = {
  setWaterMark: (options: CapabilityOptions) => unknown
}

export function callLivePlayerContextSetWaterMark(
  instance: LivePlayerContextInstance,
  options: CapabilityOptions,
) {
  const result = instance.setWaterMark({
    ...options,
    success: (value) => {
      console.log('tt.LivePlayerContext.setWaterMark success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.LivePlayerContext.setWaterMark fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.LivePlayerContext.setWaterMark return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
