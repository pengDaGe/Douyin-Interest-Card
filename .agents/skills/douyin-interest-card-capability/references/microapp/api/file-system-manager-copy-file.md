# tt.FileSystemManager.copyFile

复制文件。

## 能力信息

- 调用入口：`tt.FileSystemManager.copyFile`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-copy-file

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `srcPath` | string | 是 | - | 1.15.0 | 源文件路径，只可以是普通文件 |
| `destPath` | string | 是 | - | 1.15.0 | 目标文件路径, 必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "copyFile:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "copyFile:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 107801 | permission denied, %s %s-> %s | 没有权限 | 请查看srcPath/destPath参数是否正确 |
| 107802 | operation not permitted, %s %s | 文件路径读取后应该是一个文件 | 请查看srcPath参数是否正确 |
| 107803 | no such file or directory, %s %s-> %s | 目标路径或源文件不存在 | 请查看srcPath/destPath参数是否正确 |
| 107804 | user dir saved file size limit exceeded | 超过了可以保存的文件大小 | - |
| 161799 | no such file or directory, %s %s-> %s | srcPath参数为空 | 请查看srcPath参数是否正确 |
| 161799 | params srcPath is required | srcPath参数为空 | 请查看srcPath参数是否正确 |
| 161799 | params destpath is required | destpath参数为空 | 请查看destpath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRq2Ang)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  srcPath: string
  destPath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  copyFile: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerCopyFile(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.copyFile({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.copyFile success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.copyFile fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.copyFile return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
