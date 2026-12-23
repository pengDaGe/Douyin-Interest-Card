# tt.scanCode

调用宿主的扫码界面功能,扫码成功后返回对应的扫描结果。

## 能力信息

- 调用入口：`tt.scanCode`
- 调用形式：异步
- 能力分类：`device/scan-code`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/scan-code/tt-scan-code

## 使用前检查

- 使用限制：暂不支持 onlyFromCamera 和 scanType ；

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
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "scanCode:ok" |
| `res.result` | string | 未标注 | - | 1.0.0 | 所扫码的内容 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "scanCode:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 116201 | Scan code is running | 已经打开扫码了 | - |
| 116279 | api scope is not declared in the privacy agreement | 开发者平台控制台没有配置隐私协议对应能力，请参考https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/open-capacity/basic-capacities/privacy-agreement | 请检查隐私协议配置是否正确 |
| 116289 | system auth deny | 用户拒绝授权系统相机权限 | 用户未授予系统权限，请引导用户按需授权 |
| 116290 | auth deny | 用户拒绝授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 116295 | cancel | 用户取消扫码 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/scan-code/tt-scan-code/&prevLink=https://developer.open-douyin.com/ide/minicode/JmXD2kw)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  scanCode: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callScanCode(options: CapabilityOptions) {
  const result = taroRuntime.scanCode({
    ...options,
    success: (value) => {
      console.log('tt.scanCode success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.scanCode fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.scanCode return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
