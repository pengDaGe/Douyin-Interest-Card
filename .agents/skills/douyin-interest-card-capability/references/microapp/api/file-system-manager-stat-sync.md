# tt.FileSystemManager.statSync

获取文件 Stat 对象。

## 能力信息

- 调用入口：`tt.FileSystemManager.statSync`
- 调用形式：同步
- 能力分类：`file/file-system-manager`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-stat-sync

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `path` | string | 是 | - | 1.15.0 | 文件/目录路径 |
| `recursive` | boolean | 否 | - | 2.60.0 | 是否递归获取目录下的每个文件的 Stat 信息 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | Stat \| array | 未标注 | - | 1.15.0 | StatItem[] \| Stat 当查询结果是多个时，为数组类型；当结果唯一时，为 Stat 对象类型 |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 109001 | permission denied, %s %s | 路径没有权限 | 请查看path参数是否正确 |
| 109002 | no such file or directory, %s %s | 目标路径目录不存在 | 请查看path参数是否正确 |
| 109099 | params path is required | path是必传值 | 请查看path参数是否正确 |
| 109099 | params path is invalid | path是必传值 | 请查看path参数是否正确 |
| 161799 | inputs[0] should be string, but got %s | 参数类型不对 | 请查看path参数是否正确 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/file/file-system-manager/file-system-manager-stat-sync/&prevLink=https://developer.open-douyin.com/ide/minicode/JmV983n)

先通过 `Taro.getFileSystemManager()` 取得 `FileSystemManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type FileSystemManagerInstance = { statSync: (...args: unknown[]) => unknown }

export function callFileSystemManagerStatSync(
  instance: FileSystemManagerInstance,
  ...args: unknown[]
) {
  const result = instance.statSync(...args)
  console.log('tt.FileSystemManager.statSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
