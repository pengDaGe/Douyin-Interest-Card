# tt.FileSystemManager.appendFileSync

在文件结尾追加内容，只有用户目录(ttfile://user)下的文件可以追加，文件不存在时会新建。

## 能力信息

- 调用入口：`tt.FileSystemManager.appendFileSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`2.60.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-append-file-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `filePath` | string | 是 | - | 2.60.0 | 要追加内容的文件的路径，必须以 ttfile://user 开头 |
| `data` | string \| arraybuffer | 是 | - | 2.60.0 | 要写入的文本或二进制数据 |
| `encoding` | enum | 否 | - | 2.60.0 | 指定写入文件的字符编码 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 109301 | permission denied, %s %s | 路径没有权限 | 请查看filePath参数是否正确 |
| 109302 | no such file or directory, %s %s | 文件不存在 | 请查看filePath参数是否正确 |
| 161799 | params filePath is required | 参数filePath为空 | 请查看filePath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-append-file-sync/&prevLink=https://developer.open-douyin.com/ide/minicode/FYbCnU3)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { appendFileSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerAppendFileSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.appendFileSync(...args)
  console.log('tt.FileSystemManager.appendFileSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
