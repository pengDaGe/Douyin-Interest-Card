# tt.DownloadTask.abort

中断下载任务。其中 DownloadTask 是通过 tt.downloadFile() 返回的对象。

## 能力信息

- 调用入口：`tt.DownloadTask.abort`
- 调用形式：同步
- 能力分类：`network/http/download-task`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/http/download-task/abort

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/network/http/download-task/abort&prevLink=https://developer.open-douyin.com/ide/minicode/MYSXart)

先通过 `Taro.downloadFile(...) 返回的任务` 取得 `DownloadTask` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type DownloadTaskInstance = { abort: (...args: unknown[]) => unknown }

export function callDownloadTaskAbort(
  instance: DownloadTaskInstance,
  ...args: unknown[]
) {
  const result = instance.abort(...args)
  console.log('tt.DownloadTask.abort result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
