# tt.FileSystemManager.unlink

删除文件，只能在 ttfile://user 开头的用户目录下操作。

## 能力信息

- 调用入口：`tt.FileSystemManager.unlink`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-unlink

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `filePath` | string | 是 | - | 1.15.0 | 要删除的文件路径, 必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "unlink:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "unlink:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 107501 | permission denied, %s %s | 路径没有权限 | 请查看filePath参数是否正确 |
| 107502 | no such file or directory, %s %s | 目标路径目录不存在 | 请查看filePath参数是否正确 |
| 107503 | operation not permitted, %s %s | 路径对应的不是一个文件 | 请查看filePath参数是否正确 |
| 107599 | params filePath is required | filePath是必传值 | 请查看filePath参数是否正确 |
| 161799 | params.filePath should be string, but got %s | filePath必须是字符串 | 请查看filePath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRq2KG6)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  filePath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  unlink: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerUnlink(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.unlink({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.unlink success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.unlink fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.unlink return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
