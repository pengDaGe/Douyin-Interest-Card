# tt.navigateBack

关闭当前页面,返回上一页面或多级页面。

## 能力信息

- 调用入口：`tt.navigateBack`
- 调用形式：异步
- 能力分类：`navigation`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/navigation/tt-navigate-back

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `delta` | number | 否 | 1 | 1.0.0 | 返回的页面数，如果 delta 大于现有页面数，则返回到首页 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

无。

### `fail`

调用失败时的回调函数

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 102299 | params %@ type is not Number type | 参数校验 | - |
| 102202 | cannot navigate back at first page | 无法在首页进行回退 | - |
| 102210 | The app launch page error | 首次路由页面错误 | - |
| 102203 | Full screen player exists | 播放器全屏时调用 | - |
| 102201 | top view is null | 当前不存在页面 | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  delta?: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  navigateBack: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callNavigateBack(options: CapabilityOptions) {
  const result = taroRuntime.navigateBack({
    ...options,
    success: (value) => {
      console.log('tt.navigateBack success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.navigateBack fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.navigateBack return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
