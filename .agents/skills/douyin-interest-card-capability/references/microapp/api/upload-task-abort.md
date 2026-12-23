# tt.UploadTask.abort

中断上传任务。其中 UploadTask 是通过 tt.uploadFile() 返回的对象。

## 能力信息

- 调用入口：`tt.UploadTask.abort`
- 调用形式：同步
- 能力分类：`network/http/upload-task`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/network/http/upload-task/abort

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/network/http/upload-task/abort&prevLink=https://developer.open-douyin.com/ide/minicode/MYSvyyg)

先通过 `Taro.uploadFile(...) 返回的任务` 取得 `UploadTask` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type UploadTaskInstance = { abort: (...args: unknown[]) => unknown }

export function callUploadTaskAbort(
  instance: UploadTaskInstance,
  ...args: unknown[]
) {
  const result = instance.abort(...args)
  console.log('tt.UploadTask.abort result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
