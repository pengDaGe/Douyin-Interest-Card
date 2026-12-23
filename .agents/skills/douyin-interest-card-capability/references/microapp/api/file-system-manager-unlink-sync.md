# tt.FileSystemManager.unlinkSync

删除文件，只能删除 用户目录(ttfile://user)下的文件。

## 能力信息

- 调用入口：`tt.FileSystemManager.unlinkSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-unlink-sync

## 使用前检查

- 使用限制：filePath 必须以 ttfile://user 开头。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `filePath` | string | 是 | - | 1.15.0 | 要删除的文件路径, 必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108901 | permission denied, %s %s | 路径没有权限 | 请查看filePath参数是否正确 |
| 108902 | no such file or directory, %s %s | 目标路径目录不存在 | 请查看filePath参数是否正确 |
| 108903 | operation not permitted, %s %s | 路径对应的不是一个文件 | 请查看filePath参数是否正确 |
| 108999 | params filePath is required | filePath是必传值 | 请查看filePath参数是否正确 |
| 161799 | inputs[0] should be string, but got %s | 参数类型不对 | 请查看filePath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqJ5RF)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { unlinkSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerUnlinkSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.unlinkSync(...args)
  console.log('tt.FileSystemManager.unlinkSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
