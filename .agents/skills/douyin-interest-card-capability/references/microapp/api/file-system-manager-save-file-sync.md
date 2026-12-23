# tt.FileSystemManager.saveFileSync

保存临时文件到用户目录, 用户目录以 ttfile://user 开头。

## 能力信息

- 调用入口：`tt.FileSystemManager.saveFileSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-save-file-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `tempFilePath` | string | 是 | - | 1.15.0 | 要保存的临时文件地址, 临时文件地址必须以 ttfile://temp 开头 |
| `filePath` | string | 否 | - | 1.15.0 | 要保存的目标地址，如果没有填写将自动生成一个。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108201 | permission denied, %s %s | 没有权限 | 请查看tempFilePath参数是否正确 |
| 108202 | no such file or directory, %s %s | 目标路径目录不存在 | 请查看tempFilePath参数是否正确 |
| 108203 | user dir saved file size limit exceeded | 用户文件夹超过大小限制 | 确认已保存文件大小 |
| 108299 | params tempFilePath is required | tempFilePath是必传值 | 请查看tempFilePath参数是否正确 |
| 108299 | params tempFilePath is invalid | tempFilePath是必传值 | 请查看tempFilePath参数是否正确 |
| 161799 | inputs[0] should be string, but got %s | tempFilePath应该是string | 请查看tempFilePath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqDyJm)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { saveFileSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerSaveFileSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.saveFileSync(...args)
  console.log('tt.FileSystemManager.saveFileSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
