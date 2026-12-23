# tt.RecorderManager.offFrameRecorded

取消监听 RecorderManager.onFrameRecorded 注册的事件处理函数。

## 能力信息

- 调用入口：`tt.RecorderManager.offFrameRecorded`
- 调用形式：同步
- 能力分类：`media/record/recorder-manager`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/record/recorder-manager/recorder-manager-off-frame-recorded

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.0.0 | RecorderManager.onFrameRecorded 注册的事件处理函数；如果没有传递，则取消监听所有的 RecorderManager.onFrameRecorded 注册的事件处理函数。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 43443 | unlinkSync:fail filePath is invalid | - | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/recorder-manager-off-frame-recorded)

先通过 `Taro.getRecorderManager()` 取得 `RecorderManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type RecorderManagerInstance = { offFrameRecorded: (listener?: CapabilityListener) => unknown }

export function callRecorderManagerOffFrameRecorded(
  instance: RecorderManagerInstance,
  listener?: CapabilityListener,
) {
  const result = instance.offFrameRecorded(listener)
  console.log('tt.RecorderManager.offFrameRecorded called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
