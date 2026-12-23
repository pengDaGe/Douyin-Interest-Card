# tt.FileSystemManager.readdir

读取目录内文件列表。

## 能力信息

- 调用入口：`tt.FileSystemManager.readdir`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-readdir

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `dirPath` | string | 是 | - | 1.15.0 | 要读取的目录路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.files` | array | 未标注 | - | 1.15.0 | 指定目录下的文件名数组 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "readdir:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "readdir:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 107201 | permission denied, %s %s | 没有权限 | 请查看filePath参数是否正确 |
| 107202 | operation not permitted, %s %s | 文件路径读取后应该是一个文件 | 请查看filePath参数是否正确 |
| 107203 | no such file or directory, %s %s-> %s | 目标路径或源文件不存在 | 请查看filePath参数是否正确 |
| 161799 | params dirPath is required | dirPath是必传值 | 请查看dirPath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/file-system-manager-readdir)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  dirPath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  readdir: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerReaddir(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.readdir({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.readdir success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.readdir fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.readdir return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
