# tt.FileSystemManager.mkdirSync

在 用户目录 下创建目录。

## 能力信息

- 调用入口：`tt.FileSystemManager.mkdirSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-mkdir-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `dirPath` | string | 是 | - | 1.15.0 | 创建的目录路径, 必须 ttfile://user 开头 |
| `recursive` | boolean | 否 | - | 1.81.0 | 是否递归创建该目录的上级目录后再创建该目录。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108501 | permission denied, %s %s | 没有权限 | 请查看dirPath参数是否正确 |
| 108502 | file already exists, %s %s | 文件已经存在 | 请查看dirPath参数是否正确 |
| 108503 | no such file or directory, %s %s | 文件夹创建失败 | 请查看dirPath参数是否正确 |
| 161799 | inputs[0] should be string, but got xxx | 参数类型不对 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRVokqF)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { mkdirSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerMkdirSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.mkdirSync(...args)
  console.log('tt.FileSystemManager.mkdirSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
