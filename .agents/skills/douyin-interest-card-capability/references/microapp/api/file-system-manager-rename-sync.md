# tt.FileSystemManager.renameSync

重命名文件，可以把文件从 oldPath 移动到 newPath。

## 能力信息

- 调用入口：`tt.FileSystemManager.renameSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-rename-sync

## 使用前检查

- 使用限制：因为开发者只有在 ttfile://user 目录下才有写的权限, 因此 rename 只能在用户目录下进行。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `oldPath` | string | 是 | - | 1.15.0 | 源文件路径，可以是普通文件或目录，必须以 ttfile://user 开头 |
| `newPath` | string | 是 | - | 1.15.0 | 新文件路径，必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 109101 | permission denied, %s %s | 没有权限 | 请查看path参数是否正确 |
| 109102 | no such file or directory, %s %s -> %s | 源文件不存在 | 请查看path参数是否正确 |
| 109199 | params oldPath is required | oldPath是必传值 | 请查看oldPath参数是否正确 |
| 109199 | params newPath is required | newPath是必传值 | 请查看newPath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.157&codes_select=js,ttml,ttss&entry=pages/API/file-system-manager-rename-sync)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { renameSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerRenameSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.renameSync(...args)
  console.log('tt.FileSystemManager.renameSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
