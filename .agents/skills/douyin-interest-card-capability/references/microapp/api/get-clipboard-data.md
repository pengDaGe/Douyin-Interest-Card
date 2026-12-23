# tt.getClipboardData

获取系统剪贴板内容。基础库 2.53.0 开始,调用成功后,会弹出 toast 提示"已读取剪切板内容",持续 1.5s。

## 能力信息

- 调用入口：`tt.getClipboardData`
- 调用形式：异步
- 能力分类：`device/pasting-board`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/pasting-board/tt-get-clipboard-data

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
| `res.data` | string | 未标注 | - | 1.0.0 | 数据 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "getClipboardData:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "getClipboardData:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 104301 | get clipboard failed | 剪贴板获取失败 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 104379 | api scope is not declared in the privacy agreement | 隐私权限配置不正确 | 请检查隐私协议配置是否正确 |
| 104383 | invalid scope | 权限配置不正确 | 请检查隐私协议配置是否正确 |
| 104383 | platform auth deny | 在小程序平台上不具备相应权 | - |
| 104390 | auth deny | 用户拒绝授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 104391 | invokeFailed, intercept by ApiControl | bpea策略拦截 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 104394 | app in background | 当前小程序在后台，不能读取 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.47&entry=pages/API/tt-get-clipboard-data&codes_select=js,ttml,ttss&sdk_version=1.0.0.43)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getClipboardData: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetClipboardData(options: CapabilityOptions) {
  const result = taroRuntime.getClipboardData({
    ...options,
    success: (value) => {
      console.log('tt.getClipboardData success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getClipboardData fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getClipboardData return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
