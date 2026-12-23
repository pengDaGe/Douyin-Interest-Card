# tt.FileSystemManager.stat

获取文件 Stat 对象。

## 能力信息

- 调用入口：`tt.FileSystemManager.stat`
- 调用形式：异步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-stat

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `recursive` | boolean | 否 | false | 2.60.0 | 是否递归获取目录下的每个文件的 Stat 信息 |
| `path` | string | 是 | - | 1.15.0 | 文件/目录路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "stat:ok" |
| `res.stats` | Stat \| array | 未标注 | - | 2.60.0 | 当查询结果是多个时，为 StatItem 数组类型；当结果唯一时，为 Stat 对象类型 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "stat:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 107601 | permission denied, %s %s | 路径没有权限 | 请查看path参数是否正确 |
| 107602 | no such file or directory, %s %s | 目标路径目录不存在 | 请查看path参数是否正确 |
| 107699 | params path is required | path是必传值 | 请查看path参数是否正确 |
| 107699 | params path is invalid | path是值非法 | 请查看path参数是否正确 |
| 161799 | params.path should be string, but got %s | 参数类型不对 | 请查看path参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqALHr)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  recursive?: boolean
  path: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type FileSystemManagerInstance = {
  stat: (options: CapabilityOptions) => unknown
}

export function callFileSystemManagerStat(
  instance: FileSystemManagerInstance,
  options: CapabilityOptions,
) {
  const result = instance.stat({
    ...options,
    success: (value) => {
      console.log('tt.FileSystemManager.stat success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.FileSystemManager.stat fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.FileSystemManager.stat return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
