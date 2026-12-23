# tt.FileSystemManager.getFileInfo

获取 临时目录(ttfile://temp) 或 用户目录(ttfile://user) 下的文件信息。

## 能力信息

- 调用入口：`tt.FileSystemManager.getFileInfo`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-get-file-info

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `digestAlgorithm` | enum | 否 | md5 | 1.81.0 | 计算文件摘要的算法 |
| `filePath` | string | 是 | - | 1.15.0 | 要读取的文件路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.size` | number | 未标注 | - | 1.15.0 | 文件大小，以字节为单位 |
| `res.digest` | string | 未标注 | - | 1.81.0 | 按照传入的 digestAlgorithm 计算得出的的文件摘要 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "getFileInfo:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "getFileInfo:fail " + 错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 1617 | getFileInfo:fail filePath is invalid | filePath 参数错误 | - |
| 1617 | getFileInfo:fail permission denied, getFileInfo %s | 文件路径不可读 | - |
| 1617 | getFileInfo:fail no such file or directory, getFileInfo %s | 文件不存在 | - |
| 1617 | getFileInfo:fail operation not permitted, getFileInfo %s | filePath 类型不是文件 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-get-file-info/&prevLink=https://developer.open-douyin.com/ide/minicode/FYqAnfy)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  digestAlgorithm?: "sha1" | "md5"
  filePath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  getFileInfo: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerGetFileInfo(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.getFileInfo({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.getFileInfo success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.getFileInfo fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.getFileInfo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
