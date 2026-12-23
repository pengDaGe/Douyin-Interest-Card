# tt.FileSystemManager.readdirSync

读取目录内文件列表。

## 能力信息

- 调用入口：`tt.FileSystemManager.readdirSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-readdir-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `dirPath` | string | 是 | - | 1.15.0 | 要读取的目录路径 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | array | 未标注 | - | 1.15.0 | 返回值为指定目录下的文件名数组, 类型为 string[] |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108601 | permission denied, %s %s | 没有权限 | 请查看dirPath参数是否正确 |
| 108602 | operation not permitted, %s %s | 文件路径读取后应该是一个文件 | 请查看dirPath参数是否正确 |
| 108603 | no such file or directory, %s %s-> %s | 目标路径或源文件不存在 | 请查看dirPath参数是否正确 |
| 161799 | params dirPath is required | dirPath是必传值 | 请查看dirPath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/file-system-manager-readdir-sync)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { readdirSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerReaddirSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.readdirSync(...args)
  console.log('tt.FileSystemManager.readdirSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
