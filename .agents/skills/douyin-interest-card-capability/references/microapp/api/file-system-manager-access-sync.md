# tt.FileSystemManager.accessSync

判断文件/目录是否存在。

## 能力信息

- 调用入口：`tt.FileSystemManager.accessSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-access-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `path` | string | 是 | - | 1.15.0 | 待检测的文件或者目录地址 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108801 | permission denied, %s %s | 对应路径没有权限 | 请查看Path参数是否正确 |
| 108802 | no such file or directory, %s %s | 对应路径的文件不存在 | 请查看Path参数是否正确 |
| 161799 | params path is required | Path参数为空 | 请查看Path参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqLALM)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { accessSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerAccessSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.accessSync(...args)
  console.log('tt.FileSystemManager.accessSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
