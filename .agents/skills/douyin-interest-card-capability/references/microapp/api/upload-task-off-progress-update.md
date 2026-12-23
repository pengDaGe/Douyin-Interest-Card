# tt.UploadTask.offProgressUpdate

取消监听上传进度变化事件，其中 UploadTask 是通过 tt.uploadFile() 返回的对象。

## 能力信息

- 调用入口：`tt.UploadTask.offProgressUpdate`
- 调用形式：同步
- 能力分类：`network/http/upload-task`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/http/upload-task/off-progress-update

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.0.0 | 回调函数 |
| `callback.param` | object | 是 | - | 1.0.0 | 回调函数参数 |
| `callback.param.progress` | number | 是 | - | 1.0.0 | 上传进度 |
| `callback.param.totalBytesSent` | number | 是 | - | 1.0.0 | 已经上传的数据长度，单位 byte |
| `callback.param.totalBytesExpectedToSend` | number | 是 | - | 1.0.0 | 预期需要上传的数据总长度，单位 byte |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/network/http/upload-task/on-progress-update&prevLink=https://developer.open-douyin.com/ide/minicode/MYDkEyF)

先通过 `Taro.uploadFile(...) 返回的任务` 取得 `UploadTask` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type UploadTaskInstance = { offProgressUpdate: (listener?: CapabilityListener) => unknown }

export function callUploadTaskOffProgressUpdate(
  instance: UploadTaskInstance,
  listener?: CapabilityListener,
) {
  const result = instance.offProgressUpdate(listener)
  console.log('tt.UploadTask.offProgressUpdate called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
