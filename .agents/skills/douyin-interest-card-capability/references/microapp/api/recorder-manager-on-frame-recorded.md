# tt.RecorderManager.onFrameRecorded

监听已录制完指定帧大小的文件事件。如果设置了 frameSize，则会回调此事件，不设置则没有此回调。

## 能力信息

- 调用入口：`tt.RecorderManager.onFrameRecorded`
- 调用形式：同步
- 能力分类：`media/record/recorder-manager`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/record/recorder-manager/recorder-manager-on-frame-recorded

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.0.0 | 回调函数 |
| `callback.params` | object | 是 | - | 1.0.0 | 无 |
| `callback.params.frameBuffer` | ArrayBuffer | 是 | - | 1.0.0 | 帧的数据 |
| `callback.params.isLastFrame` | boolean | 是 | - | 1.0.0 | 是否是最后一帧 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&sdk_version=1.0.0.57&version=1.0.0.91&entry=pages/API/recorder-manager-on-frame-recorded&codes_select=js,ttml,ttss)

先通过 `Taro.getRecorderManager()` 取得 `RecorderManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type RecorderManagerInstance = { onFrameRecorded: (listener: CapabilityListener) => unknown }

export function callRecorderManagerOnFrameRecorded(
  instance: RecorderManagerInstance,
  listener: CapabilityListener,
) {
  const result = instance.onFrameRecorded(listener)
  console.log('tt.RecorderManager.onFrameRecorded called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
