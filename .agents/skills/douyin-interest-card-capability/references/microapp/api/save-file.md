# tt.saveFile

保存临时文件到用户目录，用户目录以 ttfile://user 开头。
通过 tt.downloadFile 下载的文件会保存在以 ttfile://temp 开头的临时目录，临时目录的文件会不定期清理，如果希望下载的文件永久保留，则可以通过 saveFile 将文件保存到以 ttfile://user 开头的用户目录下。

## 能力信息

- 调用入口：`tt.saveFile`
- 调用形式：异步
- 能力分类：`file`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/tt-save-file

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
| 20000 | saveFile:fail params tempFilePath is invalid | tempFilePath 参数错误 | - |
| 21101 | saveFile:fail ermission denied, saveFile %s | 无操作权限(源文件路径不可读/目标存储路径不可写) | - |
| 21102 | saveFile:fail no uch ile or directory, saveFile %s | 源文件不存在或目标存储路径的父级目录不存在 | - |
| 21103 | saveFile:fail user dir aved file size limit exceeded | 超出目录大小限制 | - |
| 21105 | saveFile:fail permission denied, saveFile %s | 源路径不是文件类型 | - |

## Taro 代码示例

示例将临时文件移入用户目录，成功返回 `savedFilePath`，失败返回 `null`。移动后原临时路径失效，后续操作使用新路径。已写入用户目录的文件可直接读取或保存到相册。

```ts
import Taro from '@tarojs/taro'

export async function persistTemporaryFile(tempFilePath: string): Promise<string | null> {
  try {
    const result = await Taro.saveFile({ tempFilePath })
    if (!result.savedFilePath) throw new Error('未返回保存后的文件路径')
    console.log('tt.saveFile success', result)
    return result.savedFilePath
  } catch (error) {
    console.error('tt.saveFile fail', error)
    return null
  }
}
```

调用方等待返回值，再更新文件记录；返回 `null` 时显示失败提示并允许重试。

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
