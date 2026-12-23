# tt.FileSystemManager.truncate

对文件内容进行截断操作，只有用户目录(ttfile://user)下的文件可以截断。

## 能力信息

- 调用入口：`tt.FileSystemManager.truncate`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`2.60.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-truncate

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `length` | number | 是 | 0 | 2.60.0 | 截断位置，默认 0。如果 length 小于文件长度（字节），则只有前面 length 个字节会保留在文件中，其余内容会被删除；如果 length 大于文件长度，则会对其进行扩展，并且扩展部分将填充空字节（'\0'） |
| `filePath` | string | 是 | - | 2.60.0 | 要截断的文件路径, 必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.60.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 2.60.0 | "truncate:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.60.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 2.60.0 | "truncate:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108101 | permission denied, %s %s | 路径没有权限 | 请查看filePath参数是否正确 |
| 108102 | no such file or directory, %s %s | 目标路径目录不存在 | 请查看filePath参数是否正确 |
| 108104 | operation not permitted, %s %s | 路径对应的不是一个文件类型不正确(不是文件路径) | 请查看filePath参数是否正确 |
| 108199 | params filePath is required | filePath是必传值 | 请查看filePath参数是否正确 |
| 108199 | params filePath is invalid | filePath是必传值 | 请查看filePath参数是否正确 |
| 161799 | params.filePath should be string, but got xxx | 参数类型不对 | 请查看filePath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-truncate/&prevLink=https://developer.open-douyin.com/ide/minicode/FYttbBx)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  length: number
  filePath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  truncate: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerTruncate(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.truncate({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.truncate success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.truncate fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.truncate return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
