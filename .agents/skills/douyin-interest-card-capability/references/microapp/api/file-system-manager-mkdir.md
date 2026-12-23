# tt.FileSystemManager.mkdir

在 用户目录 下创建目录

## 能力信息

- 调用入口：`tt.FileSystemManager.mkdir`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-mkdir

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `recursive` | boolean | 否 | false | 1.81.0 | 是否递归创建该目录的上级目录后再创建该目录 |
| `dirPath` | string | 是 | - | 1.15.0 | 创建的目录路径, 必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | " mkdir:ok " |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "mkdir:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 102699 | dirPath is invalid | dirPath是必传值 | 请查看dirPath参数是否正确 |
| 107101 | permission denied, %s %s | 没有权限 | 请查看dirPath参数是否正确 |
| 107102 | file already exists, %s %s | 文件已经存在 | 请查看dirPath参数是否正确 |
| 107103 | no such file or directory, %s %s | 文件夹创建失败 | 请查看dirPath参数是否正确 |
| 107191 | sandbox is nil | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 161799 | params dirPath is required | dirPath是必传值 | 请查看dirPath参数是否正确 |
| 161799 | inputs[0] should be string, but got xxx | 参数类型不对 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRVECw6)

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
  mkdir: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerMkdir(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.mkdir({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.mkdir success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.mkdir fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.mkdir return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
