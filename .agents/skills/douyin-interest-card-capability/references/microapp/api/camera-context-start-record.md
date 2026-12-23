# tt.CameraContext.startRecord

开始录像。

## 能力信息

- 调用入口：`tt.CameraContext.startRecord`
- 调用形式：同步
- 能力分类：`media/camera/camera-context`
- 最低基础库：`2.41.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/camera/camera-context/camera-context-start-record

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `timeoutCallback` | function/event | 否 | - | 2.41.0 | 超过 30s 时会结束录像 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `Taro.createCameraContext()` 取得 `CameraContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  [key: string]: unknown
}

type CameraContextInstance = {
  startRecord: (options: CapabilityOptions) => unknown
}

export function callCameraContextStartRecord(
  instance: CameraContextInstance,
  options: CapabilityOptions,
) {
  const result = instance.startRecord({
    ...options,
  })
  console.log('tt.CameraContext.startRecord return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
