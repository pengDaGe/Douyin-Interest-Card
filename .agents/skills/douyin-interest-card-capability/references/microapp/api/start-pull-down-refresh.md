# tt.startPullDownRefresh

下拉刷新，小程序会主动触发下拉刷新动画，直到调用 tt.stopPullDownRefresh 成功后停止，调用该方法与用户手动触发下拉刷新效果一致。

## 能力信息

- 调用入口：`tt.startPullDownRefresh`
- 调用形式：异步
- 能力分类：`interface/drop-down-refresh`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/drop-down-refresh/tt-start-pull-down-refresh

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "startPullDownRefresh:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "startPullDownRefresh:fail" + 详细错误信息 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/tt-on-pull-down-refresh&codes_select=ttml,ttss,js&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Finterface%2Fdrop-down-refresh%2Ftt-start-pull-down-refresh%2F)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  startPullDownRefresh: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callStartPullDownRefresh(options: CapabilityOptions) {
  const result = taroRuntime.startPullDownRefresh({
    ...options,
    success: (value) => {
      console.log('tt.startPullDownRefresh success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.startPullDownRefresh fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.startPullDownRefresh return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
