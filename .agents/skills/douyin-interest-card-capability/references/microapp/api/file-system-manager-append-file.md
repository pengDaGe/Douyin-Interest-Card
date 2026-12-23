# tt.FileSystemManager.appendFile

在文件结尾追加内容，只有用户目录(ttfile://user)下的文件可以追加，文件不存在时会新建。

## 能力信息

- 调用入口：`tt.FileSystemManager.appendFile`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`2.60.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-append-file

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `encoding` | enum | 否 | utf-8 | 2.60.0 | 指定写入文件的字符编码 |
| `data` | string \| arraybuffer | 是 | - | 2.60.0 | 要写入的文本或二进制数据 |
| `filePath` | string | 是 | - | 2.60.0 | 要追加内容的文件路径，必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.60.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 2.60.0 | "appendFile:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.60.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 2.60.0 | "appendFile:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108001 | permission denied, %s %s | 路径没有权限 | 请查看filePath参数是否正确 |
| 108002 | no such file or directory, %s%s | 文件不存在 | 请查看filePath参数是否正确 |
| 108004 | operation not permitted, %s %s | 文件路径读取后应该是一个文件 | 请查看filePath参数是否正确 |
| 108091 | sandbox is nil | 小程序沙盒尚未创建 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 108091 | operation fail | 兜底错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 161799 | params filePath is required | 参数filePath为空 | 请确保filePath参数不为空 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-append-file/&prevLink=https://developer.open-douyin.com/ide/minicode/FYqwdHo)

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
  appendFile: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerAppendFile(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.appendFile({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.appendFile success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.appendFile fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.appendFile return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
