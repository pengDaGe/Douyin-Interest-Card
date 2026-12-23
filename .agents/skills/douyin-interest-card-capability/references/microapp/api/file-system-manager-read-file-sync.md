# tt.FileSystemManager.readFileSync

读取本地文件内容。

## 能力信息

- 调用入口：`tt.FileSystemManager.readFileSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-read-file-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `filePath` | string | 是 | - | 1.15.0 | 要读取的文件的路径 |
| `encoding` | string | 否 | - | 1.15.0 | 字符编码 |
| `position` | number | 否 | - | 2.60.0 | 从文件指定位置开始读，如果不指定，则从文件头开始读。读取的范围应该是左闭右开区间 [position, position+length)。有效范围：[0, fileLength - 1]。单位：byte |
| `length` | number | 否 | - | 2.60.0 | 指定文件的长度，如果不指定，则读到文件末尾。有效范围：[1, fileLength]。单位：byte |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | string \| arraybuffer | 未标注 | - | 1.15.0 | 文件内容, 根据 encoding 设置不同返回 string 或 ArrayBuffer 类型 |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 108301 | permission denied, %s %s | 没有权限 | 请查看filePath参数是否正确 |
| 108303 | no such file or directory, %s %s-> %s | 目标路径或源文件不存在 | 请查看filePath参数是否正确 |
| 161799 | params filePath is required | filePath是必传值 | 请查看filePath参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&&entry=pages/API/file-system-manager-read-file-sync)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { readFileSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerReadFileSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.readFileSync(...args)
  console.log('tt.FileSystemManager.readFileSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
