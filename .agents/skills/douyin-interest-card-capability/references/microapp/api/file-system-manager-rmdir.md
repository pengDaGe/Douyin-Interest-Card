# tt.FileSystemManager.rmdir

删除目录, 只能是 ttfile://user 下的目录。

## 能力信息

- 调用入口：`tt.FileSystemManager.rmdir`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-ir.md

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `recursive` | boolean | 否 | false | 1.81.0 | 是否递归删除目录。如果为 true，则删除该目录和该目录下的所有子目录以及文件。 |
| `dirPath` | string | 是 | - | 1.15.0 | 要删除的目录路径， 必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "rmdir:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "rmdir:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 107301 | permission denied, %s %s | 没有权限 | 请检查相关参数是否正确 |
| 107302 | no such file or directory, %s %s | 目标路径目录不存在 | 请查看path参数是否正确 |
| 107303 | directory not empty | 目录不为空 | 请查看path参数是否正确 |
| 107305 | operation not permitted, %s %s | 目标路径不是目录 | 请查看path参数是否正确 |
| 107399 | params dirPath is required | dirPath是必传值 | 请查看path参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqexv9)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  recursive?: boolean
  dirPath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  rmdir: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerRmdir(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.rmdir({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.rmdir success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.rmdir fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.rmdir return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
