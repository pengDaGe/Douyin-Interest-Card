# tt.getFileSystemManager

获取全局唯一的文件管理器。

## 能力信息

- 调用入口：`tt.getFileSystemManager`
- 调用形式：同步
- 能力分类：`file`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/tt-get-file-system-manager

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `FileSystemManager` | object | 未标注 | - | 1.15.0 | FileSystemManager |

## 返回实例：`FileSystemManager`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `access` | 判断文件/目录是否存在 | 1.15.0 | [原子能力说明](file-system-manager-access.md) |
| `accessSync` | 同步判断文件/目录是否存在 | 1.15.0 | [原子能力说明](file-system-manager-access-sync.md) |
| `appendFile` | 在文件结尾追加内容在 | 2.60.0 | [原子能力说明](file-system-manager-append-file.md) |
| `appendFileSync` | 同步在文件结尾追加内容在 | 2.60.0 | [原子能力说明](file-system-manager-append-file-sync.md) |
| `copyFile` | 复制文件 | 1.15.0 | [原子能力说明](file-system-manager-copy-file.md) |
| `copyFileSync` | 同步复制文件 | 1.15.0 | [原子能力说明](file-system-manager-copy-file-sync.md) |
| `getFileInfo` | 获取该小程序下的 本地临时文件 或 本地缓存文件 信息 | 1.15.0 | [原子能力说明](file-system-manager-get-file-info.md) |
| `getSavedFileList` | 获取该小程序下已保存的本地缓存文件列表 | 1.15.0 | [原子能力说明](file-system-manager-get-saved-file-list.md) |
| `mkdir` | 创建目录 | 1.15.0 | [原子能力说明](file-system-manager-mkdir.md) |
| `mkdirSync` | 同步创建目录 | 1.15.0 | [原子能力说明](file-system-manager-mkdir-sync.md) |
| `readdir` | 读取目录内文件列表 | 1.15.0 | [原子能力说明](file-system-manager-readdir.md) |
| `readdirSync` | 同步读取目录内文件列表 | 1.15.0 | [原子能力说明](file-system-manager-readdir-sync.md) |
| `readFile` | 读取本地文件内容 | 1.15.0 | [原子能力说明](file-system-manager-read-file.md) |
| `readFileSync` | 同步读取本地文件内容 | 1.15.0 | [原子能力说明](file-system-manager-read-file-sync.md) |
| `removeSavedFile` | 删除该小程序下已保存的本地缓存文件 | 1.15.0 | [原子能力说明](file-system-manager-remove-saved-file.md) |
| `rename` | 重命名文件，可以把文件从 oldPath 移动到 newPath | 1.15.0 | [原子能力说明](file-system-manager-rename.md) |
| `renameSync` | 同步重命名文件，可以把文件从 oldPath 移动到 newPath | 1.15.0 | [原子能力说明](file-system-manager-rename-sync.md) |
| `rmdir` | 删除目录 | 1.15.0 | [原子能力说明](file-system-manager-rmdir.md) |
| `rmdirSync` | 同步删除目录 | 1.15.0 | [原子能力说明](file-system-manager-rmdir-sync.md) |
| `saveFile` | 保存临时文件到本地。此接口会移动临时文件，因此调用成功后，tempFilePath 将不可用 | 1.15.0 | [原子能力说明](file-system-manager-save-file.md) |
| `saveFileSync` | 同步保存临时文件到本地。此接口会移动临时文件，因此调用成功后，tempFilePath 将不可用 | 1.15.0 | [原子能力说明](file-system-manager-save-file-sync.md) |
| `stat` | 获取文件 Stat 对象 | 1.15.0 | [原子能力说明](file-system-manager-stat.md) |
| `statSync` | 同步获取文件 Stat 对象 | 1.15.0 | [原子能力说明](file-system-manager-stat-sync.md) |
| `truncate` | 对文件内容进行截断操作 | 2.60.0 | [原子能力说明](file-system-manager-truncate.md) |
| `truncateSync` | 同步对文件内容进行截断操作 | 2.60.0 | [原子能力说明](file-system-manager-truncate-sync.md) |
| `unlink` | 删除文件 | 1.15.0 | [原子能力说明](file-system-manager-unlink.md) |
| `unlinkSync` | 同步删除文件 | 1.15.0 | [原子能力说明](file-system-manager-unlink-sync.md) |
| `unzip` | 解压文件 | 1.15.0 | [原子能力说明](file-system-manager-unzip.md) |
| `writeFile` | 写文件 | 1.15.0 | [原子能力说明](file-system-manager-write-file.md) |
| `writeFileSync` | 同步写文件 | 1.15.0 | [原子能力说明](file-system-manager-write-file-sync.md) |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 1617 | writeFile:fail filePath is invalid | filePath 参数错误 | - |
| 1617 | writeFile:fail data is invalid | data 传入参数类型不正确 | - |
| 1617 | writeFile:fail permission denied, writeFile %s | 文件路径不可写 | - |
| 1617 | writeFile:fail no such file or directory, writeFile %s | 路径父级目录不存在 | - |
| 1617 | writeFile:fail user dir saved file size limit exceeded | 超出目录大小限制 | - |
| 1617 | writeFile:fail operation not permitted, writeFile %s | filePath 类型不是文件 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRVE9Mg)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getFileSystemManager: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetFileSystemManager(...args: unknown[]) {
  const result = taroRuntime.getFileSystemManager(...args)
  console.log('tt.getFileSystemManager result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
