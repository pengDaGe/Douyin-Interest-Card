# tt.FileSystemManager.saveFile

保存临时文件到用户目录, 用户目录以 ttfile://user 开头。

## 能力信息

- 调用入口：`tt.FileSystemManager.saveFile`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-save-file

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `filePath` | string | 否 | - | 1.15.0 | 要存储的路径, 必须以 ttfile://user 开头 |
| `tempFilePath` | string | 是 | - | 1.15.0 | 文件临时路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.savedFilePath` | string | 未标注 | - | 1.15.0 | 保存后文件路径 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "saveFile:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "saveFile:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 106901 | permission denied, %s %s | 没有权限 | 请查看path参数是否正确 |
| 106902 | no such file or directory, %s %s | 目标路径目录不存在 | 请查看path参数是否正确 |
| 106903 | user dir saved file size limit exceeded | 用户文件夹超过大小限制 | 确认已保存文件大小 |
| 106905 | operation not permitted, %s %s | 目标路径不是目录 | 请查看path参数是否正确 |
| 106991 | sandbox is nil | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 106991 | operation fail | 兜底错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 106999 | params tempFilePath is required | tempFilePath是必传值 | 请查看tempFilePath参数是否正确 |
| 106999 | params tempFilePath is invalid | tempFilePath是必传值 | 请查看tempFilePath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqe97L)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  filePath?: string
  tempFilePath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  saveFile: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerSaveFile(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.saveFile({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.saveFile success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.saveFile fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.saveFile return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
