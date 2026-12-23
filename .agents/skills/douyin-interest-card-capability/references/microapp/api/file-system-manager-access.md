# tt.FileSystemManager.access

判断文件/目录是否存在。

## 能力信息

- 调用入口：`tt.FileSystemManager.access`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-access

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `path` | string | 是 | - | 1.15.0 | 要判断是否存在的文件/目录路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "access:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "access:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 107401 | permission denied, %s %s | 对应路径没有权限 | 请查看Path参数是否正确 |
| 107402 | no such file or directory, %s %s | 对应路径的文件不存在 | 请查看Path参数是否正确 |
| 161799 | params path is required | Path参数为空 | 请查看Path参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRVWgVo)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  path: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  access: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerAccess(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.access({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.access success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.access fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.access return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
