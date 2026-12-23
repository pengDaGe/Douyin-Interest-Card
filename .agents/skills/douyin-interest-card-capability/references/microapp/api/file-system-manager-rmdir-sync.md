# tt.FileSystemManager.rmdirSync

删除目录, 开发者只能删除 用户目录(ttfile://user) 下的目录。

## 能力信息

- 调用入口：`tt.FileSystemManager.rmdirSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-ir-sync.md

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `dirPath` | string | 是 | - | 1.15.0 | 要删除的目录路径， 必须以 ttfile://user 开头的字符串 |
| `recursive` | boolean | 否 | - | 1.81.0 | 是否递归删除目录。如果为 true，则删除该目录和该目录下的所有子目录以及文件 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108701 | permission denied, %s %s | 没有权限 | 请查看path参数是否正确 |
| 108702 | no such file or directory, %s %s | 目标路径目录不存在 | 请查看path参数是否正确 |
| 108703 | directory not empty | 目录不为空 | 请查看path参数是否正确 |
| 108705 | operation not permitted, %s %s | 目标路径不是目录 | 请查看path参数是否正确 |
| 161799 | params dirPath is required | dirPath是必传值 | 请查看path参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqMJae)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { rmdirSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerRmdirSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.rmdirSync(...args)
  console.log('tt.FileSystemManager.rmdirSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
