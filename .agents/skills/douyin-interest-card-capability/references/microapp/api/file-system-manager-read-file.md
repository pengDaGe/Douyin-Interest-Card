# tt.FileSystemManager.readFile

读取本地文件内容。

## 能力信息

- 调用入口：`tt.FileSystemManager.readFile`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-read-file

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `length` | number | 否 | - | 2.60.0 | 指定文件的长度，如果不指定，则读到文件末尾。有效范围：[1, fileLength]。单位：byte |
| `position` | number | 否 | - | 2.60.0 | 从文件指定位置开始读，如果不指定，则从文件头开始读。读取的范围应该是左闭右开区间 [position, position+length)。有效范围：[0, fileLength - 1]。单位：byte |
| `encoding` | enum | 否 | - | 1.15.0 | 指定读取文件的字符编码，如果不传 encoding，则以 ArrayBuffer 格式读取文件的二进制内容 |
| `filePath` | string | 是 | - | 1.15.0 | 要读取的文件的路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.data` | string \| arraybuffer | 未标注 | - | 1.15.0 | “string \| ArrayBuffer 类型的数据” |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "readFile:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "readFile:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 102601 | permission denied, %s %s | 没有权限 | 请查看filePath参数是否正确 |
| 102602 | operation not permitted, %s %s | 文件路径读取后应该是一个文件 | 请查看filePath参数是否正确 |
| 102603 | no such file or directory, %s %s-> %s | 目标路径或源文件不存在 | 请查看filePath参数是否正确 |
| 102604 | oom, error = '%s' | 读取文件过大, OOM | 尝试预先处理待读取文件 |
| 102691 | sandbox is nil | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 102691 | operation fail | 兜底错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 102699 | the value of 'position' is out of range | position参数不在范围内 | position参数不在范围内 |
| 102699 | params filePath is required | filePath是必传值 | 请查看filePath参数是否正确 |
| 102699 | the value of 'length' is out of range | length参数不在范围内 | length参数不在范围内 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&&entry=pages/API/file-system-manager-read-file)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例。`readFile` 不返回 Promise；文件内容在 `success` 回调参数的 `data` 字段中，读取失败由 `fail` 回调处理。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  length?: number
  position?: number
  encoding?: "utf-8" | "ascii" | "base64" | "binary" | "hex" | "ucs2" | "ucs-2" | "utf16le" | "utf-16le" | "utf8" | "latin1"
  filePath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  readFile: (options: CapabilityOptions) => void
}

export function callFileSystemManagerReadFile(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  instance.readFile({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.readFile success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.readFile fail', error)
      options.fail?.(error)
    },
  })
}
```

需要 `await` 时，可将下面的 `readFileAsync` 辅助函数加入业务代码；它不是 Taro 内置 API。Promise 的成功值是原 `success` 回调收到的结果对象，文件内容仍取其 `data` 字段；失败时以原 `fail` 回调收到的错误对象拒绝 Promise。

```ts
import Taro from '@tarojs/taro'

export function readFileAsync(
  options: Omit<Taro.FileSystemManager.ReadFileOption, 'success' | 'fail'>,
): Promise<Taro.FileSystemManager.ReadFileSuccessCallbackResult> {
  return new Promise((resolve, reject) => {
    Taro.getFileSystemManager().readFile({
      ...options,
      success: resolve,
      fail: reject,
    })
  })
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
