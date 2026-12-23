# tt.FileSystemManager.copyFileSync

同步复制文件。

## 能力信息

- 调用入口：`tt.FileSystemManager.copyFileSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-copy-file-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `srcPath` | string | 是 | - | 1.15.0 | 源文件地址 |
| `destPath` | string | 是 | - | 1.15.0 | 目标文件地址，必须以 ttfile://user 开头 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 109201 | permission denied, %s %s-> %s | 没有权限 | 请查看srcPath/destPath参数是否正确 |
| 109202 | operation not permitted, %s %s | 文件路径读取后应该是一个文件 | 请查看srcPath参数是否正确 |
| 109203 | no such file or directory, %s %s-> %s | 目标路径或源文件不存在 | 请查看srcPath/destPath参数是否正确 |
| 109204 | user dir saved file size limit exceeded | 超过了可以保存的文件大小 | - |
| 161799 | no such file or directory, %s %s-> %s | srcPath参数为空 | 请查看srcPath参数是否正确 |
| 161799 | params srcPath is required | srcPath参数为空 | 请查看srcPath参数是否正确 |
| 161799 | params destpath is required | destpath参数为空 | 请查看destpath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-copy-file-sync/&prevLink=https://developer.open-douyin.com/ide/minicode/JmVm7Rk)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { copyFileSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerCopyFileSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.copyFileSync(...args)
  console.log('tt.FileSystemManager.copyFileSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
