# tt.Stat.isDirectory

判断当前文件是否一个目录。

## 能力信息

- 调用入口：`tt.Stat.isDirectory`
- 调用形式：同步
- 能力分类：`file/stat`
- 最低基础库：`2.41.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/stat/stat-is-directory

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | boolean | 未标注 | - | 2.41.0 | 表示当前文件是否一个目录。 |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/stat-is-directory)

先通过 `FileSystemManager.stat/statSync 返回的 Stat 实例` 取得 `Stat` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type StatInstance = { isDirectory: (...args: unknown[]) => unknown }

export function callStatIsDirectory(
  instance: StatInstance,
  ...args: unknown[]
) {
  const result = instance.isDirectory(...args)
  console.log('tt.Stat.isDirectory result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
