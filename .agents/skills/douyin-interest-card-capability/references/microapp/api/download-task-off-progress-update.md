# tt.DownloadTask.offProgressUpdate

取消监听下载进度变化事件，其中 DownloadTask 是通过 tt.downloadFile() 返回的对象。

## 能力信息

- 调用入口：`tt.DownloadTask.offProgressUpdate`
- 调用形式：同步
- 能力分类：`network/http/download-task`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/http/download-task/off-progress-update

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.0.0 | 需要取消监听的回调函数 |
| `callback.param` | object | 是 | - | 1.0.0 | 无 |
| `callback.param.progress` | number | 是 | - | 1.0.0 | 下载进度 |
| `callback.param.totalBytesWritten` | number | 是 | - | 1.0.0 | 已经下载的数据长度，单位 byte |
| `callback.param.totalBytesExpectedToWrite` | number | 是 | - | 1.0.0 | 预期需要下载的数据总长度，单位 byte |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/network/http/download-task/off-progress-update&prevLink=https://developer.open-douyin.com/ide/minicode/MYyuY31)

先通过 `Taro.downloadFile(...) 返回的任务` 取得 `DownloadTask` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DownloadTaskInstance = { offProgressUpdate: (listener?: CapabilityListener) => unknown }

export function callDownloadTaskOffProgressUpdate(
  instance: DownloadTaskInstance,
  listener?: CapabilityListener,
) {
  const result = instance.offProgressUpdate(listener)
  console.log('tt.DownloadTask.offProgressUpdate called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
