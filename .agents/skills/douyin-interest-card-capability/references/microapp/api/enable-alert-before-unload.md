# tt.enableAlertBeforeUnload

开启小程序页面返回询问对话框。 当用户在小程序非最底层页面点击左上角返回按钮、左上角首页按钮或 Android 系统 back 键时,弹起询问弹窗

## 能力信息

- 调用入口：`tt.enableAlertBeforeUnload`
- 调用形式：异步
- 能力分类：`interface/interfeedback`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/interfeedback/tt-enable-alert-before-unload

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `message` | string | 否 | 确认返回上一级吗 | 2.63.0 | 询问对话框内容，最多 50 个中文字符 |
| `confirmText` | string | 否 | 确定 | 2.63.0 | 确定按钮的文案，最多 4 个中文字符 |
| `cancelText` | string | 否 | 取消 | 2.63.0 | 取消按钮的文案，最多 4 个中文字符 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.63.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 2.63.0 | "enableAlertBeforeUnload:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.63.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 2.63.0 | "enableAlertBeforeUnload:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 114299 | enableAlertBeforeUnload:fail confirmText is too long,enableAlertBeforeUnload:fail message is too long,enableAlertBeforeUnload:fail cancelText is too long | 参数长度校验 | 检查参数 |
| 114292 | enableAlertBeforeUnload:fail native exception java.lang.IndexOutOfBoundsException: Index: 1 | - | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.133&entry=pages/API/tt-enable-alert-before-unload&codes_select=js,ttml,ttss&sdk_version=1.0.0.173)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  message?: string
  confirmText?: string
  cancelText?: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  enableAlertBeforeUnload: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callEnableAlertBeforeUnload(options: CapabilityOptions) {
  const result = taroRuntime.enableAlertBeforeUnload({
    ...options,
    success: (value) => {
      console.log('tt.enableAlertBeforeUnload success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.enableAlertBeforeUnload fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.enableAlertBeforeUnload return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
