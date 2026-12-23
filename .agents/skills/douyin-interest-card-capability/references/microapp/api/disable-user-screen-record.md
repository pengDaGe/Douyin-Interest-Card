# tt.disableUserScreenRecord

调用该 API 可以禁止用户录屏。 iOS 从基础库 2.98.0 开始支持 tt.disableUserScreenRecord，但是仅支持防 Video组件所在页面录屏。

## 能力信息

- 调用入口：`tt.disableUserScreenRecord`
- 调用形式：异步
- 能力分类：`device/screen`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/screen/tt-disable-user-screen-record

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.7.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 2.7.0 | "disableUserScreenRecord:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.7.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 2.7.0 | "disableUserScreenRecord:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 105601 | disableUserScreenRecord:fail API not available | - | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/tt-disable-user-screen-record)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  disableUserScreenRecord: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callDisableUserScreenRecord(options: CapabilityOptions) {
  const result = taroRuntime.disableUserScreenRecord({
    ...options,
    success: (value) => {
      console.log('tt.disableUserScreenRecord success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.disableUserScreenRecord fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.disableUserScreenRecord return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
