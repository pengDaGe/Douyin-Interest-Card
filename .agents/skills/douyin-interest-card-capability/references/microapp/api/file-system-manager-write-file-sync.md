# tt.FileSystemManager.writeFileSync

写文件。

## 能力信息

- 调用入口：`tt.FileSystemManager.writeFileSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-write-file-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `filePath` | string | 是 | - | 1.15.0 | 要写入的文件路径, 必须以 ttfile://user 开头 |
| `data` | string \| arraybuffer | 是 | - | 1.15.0 | 要写入的文本或二进制数据 |
| `encoding` | enum | 否 | - | 1.15.0 | 指定写入文件的字符编码 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108401 | permission denied, %s %s | 对应路径没有权限 | 请查看参数是否正确 |
| 108402 | no such file or directory, %s %s -> | 没有对应的文件 | 请查看参数是否正确 |
| 108403 | user dir saved file size limit exceeded | 文件大小超过限制 | 请查看参数是否正确 |
| 108491 | operation fail | 文件写入失败 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 108499 | data is invalid | 数据不合法 | 请查看参数是否正确 |
| 161799 | inputs[0] should be string, but got %s | 参数类型不对 | 请查看参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/file-system-manager-write-file-sync)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { writeFileSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerWriteFileSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.writeFileSync(...args)
  console.log('tt.FileSystemManager.writeFileSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
