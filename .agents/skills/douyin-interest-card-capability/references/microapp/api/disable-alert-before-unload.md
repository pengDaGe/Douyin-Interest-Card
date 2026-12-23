# tt.disableAlertBeforeUnload

关闭小程序页面返回询问对话框。

## 能力信息

- 调用入口：`tt.disableAlertBeforeUnload`
- 调用形式：异步
- 能力分类：`interface/interfeedback`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/interfeedback/tt-disable-alert-before-unload

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.63.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.63.0 | "disableAlertBeforeUnload:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.63.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.63.0 | "disableAlertBeforeUnload:fail" + 详细错误信息 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-enable-alert-before-unload)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  disableAlertBeforeUnload: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callDisableAlertBeforeUnload(options: CapabilityOptions) {
  const result = taroRuntime.disableAlertBeforeUnload({
    ...options,
    success: (value) => {
      console.log('tt.disableAlertBeforeUnload success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.disableAlertBeforeUnload fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.disableAlertBeforeUnload return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
