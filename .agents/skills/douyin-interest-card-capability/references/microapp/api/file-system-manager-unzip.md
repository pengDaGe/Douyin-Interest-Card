# tt.FileSystemManager.unzip

解压文件。

## 能力信息

- 调用入口：`tt.FileSystemManager.unzip`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-unzip

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `zipFilePath` | string | 是 | - | 1.15.0 | 源文件路径，只可以是 zip 压缩文件 |
| `targetPath` | string | 是 | - | 1.15.0 | 目标目录路径, 必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "unzip:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "unzip:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 107901 | permission denied, %s %s | zipFilePath或者targetPath的路径没有权限 | 请查看参数是否正确 |
| 107902 | operation not permitted, %s %s | zipFilePath对应的地址不是文件 | 请查看参数是否正确 |
| 107903 | no such file or directory, %s %s -> %s | 源文件不存在 | 请查看参数是否正确 |
| 107991 | operation fail | 解压失败 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 107999 | params zipFilePath is required | zipFilePath是必传值 | 请查看参数是否正确 |
| 107999 | params targetPath is required | targetPath是必传值 | 请查看参数是否正确 |
| 161799 | params.zipFilePath should be string, but got %s | 参数类型不对 | 请查看参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/file-system-manager-unzip)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  zipFilePath: string
  targetPath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  unzip: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerUnzip(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.unzip({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.unzip success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.unzip fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.unzip return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
