# tt.FileSystemManager.writeFile

写文件，只能写入用户目录(ttfile://user)。

## 能力信息

- 调用入口：`tt.FileSystemManager.writeFile`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-write-file

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `encoding` | enum | 否 | utf8 | 1.15.0 | 指定写入文件的字符编码 |
| `data` | string \| arraybuffer | 是 | - | 1.15.0 | 要写入的文本或二进制数据 |
| `filePath` | string | 是 | - | 1.15.0 | 要写入的文件路径, 必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "writeFile:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "writeFile:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 107001 | permission denied, %s %s | 对应路径没有权限 | 请查看参数是否正确 |
| 107002 | no such file or directory, %s %s -> | 没有对应的文件 | 请查看参数是否正确 |
| 107003 | user dir saved file size limit exceeded | 文件大小超过限制 | 文件过大，请检查文件 |
| 107091 | operation fail | 文件写入失败 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 107099 | data is invalid | 数据不合法 | 请查看参数是否正确 |
| 107099 | params filePath is required | filePath必传 | 请查看参数是否正确 |
| 161799 | params.filePath should be string, but got %s | 参数类型不对 | 请查看参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRq6dR3)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  encoding?: "utf-8" | "ascii" | "base64" | "binary" | "hex" | "ucs2" | "ucs-2" | "utf16le" | "utf-16le" | "utf8" | "latin1"
  data: string | ArrayBuffer
  filePath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  writeFile: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerWriteFile(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.writeFile({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.writeFile success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.writeFile fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.writeFile return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
