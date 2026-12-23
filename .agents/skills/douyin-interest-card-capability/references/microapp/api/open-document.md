# tt.openDocument

新开页面打开文档,支持格式：doc,docx,xls,xlsx,ppt,pptx,pdf。

## 能力信息

- 调用入口：`tt.openDocument`
- 调用形式：异步
- 能力分类：`file`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/tt-open-document

## 使用前检查

- 使用限制：Tip: iOS 暂不支持预览 ppt；
Tip: Android 暂不支持小程序内预览

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `fileType` | enum | 否 | - | 1.85.0 | 文件类型，指定文件类型打开文件，有效值 doc，docx，xls，xlsx，ppt，pptx，pdf |
| `fileName` | string | 否 | - | 1.85.0 | 文件名称，用于保存到手机以及预览页面标题 |
| `filePath` | string | 是 | - | 1.85.0 | 文件路径，可通过 downloadFile 获得 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.85.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.85.0 | "openDocument:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.85.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.85.0 | "openDocument:fail" + 错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 114801 | permission denied, %s %s | 路径无操作权限 | 请查看参数是否正确 |
| 114802 | no such file or directory, %s %s | 文件不存在 | 请查看参数是否正确 |
| 114803 | operation not permitted, openDocument %s | 文件类型错误 | 请查看参数是否正确 |
| 114889 | system auth deny | 用户拒绝授权系统存储权限 | 用户未授予系统权限，请引导用户按需授权 |
| 114899 | param filePath is required | 参数错误 | 请根据错误信息修改参数类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/file/tt-open-document)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  fileType?: "doc" | "docx" | "xls" | "xlsx" | "ppt" | "pptx" | "pdf"
  fileName?: string
  filePath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  openDocument: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenDocument(options: CapabilityOptions) {
  const result = taroRuntime.openDocument({
    ...options,
    success: (value) => {
      console.log('tt.openDocument success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.openDocument fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.openDocument return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
