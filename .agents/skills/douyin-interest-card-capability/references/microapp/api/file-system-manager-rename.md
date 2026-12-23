# tt.FileSystemManager.rename

重命名文件，可以把文件从 oldPath 移动到 newPath。

## 能力信息

- 调用入口：`tt.FileSystemManager.rename`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-rename

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `oldPath` | string | 是 | - | 1.15.0 | 源文件路径，可以是普通文件或目录,必须以 ttfile://user 开头 |
| `newPath` | string | 是 | - | 1.15.0 | 新文件路径,必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "rename:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "rename:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 107701 | permission denied, %s %s | 没有权限 | 请查看path参数是否正确 |
| 107702 | no such file or directory, %s %s -> %s | 源文件不存在 | 请查看path参数是否正确 |
| 107703 | operation not permitted, %s%s | 错误的path类型 | 请查看path参数是否正确 |
| 107799 | params oldPath is required | oldPath是必传值 | 请查看oldPath参数是否正确 |
| 107799 | params newPath is required | newPath是必传值 | 请查看newPath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqeGr2)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  oldPath: string
  newPath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  rename: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerRename(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.rename({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.rename success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.rename fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.rename return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
