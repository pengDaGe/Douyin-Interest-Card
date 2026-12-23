# tt.getRecorderManager

获取全局唯一的 recorderManager。通过 recorderManager 进行录音操作和管理。该 api 多次调用时返回的是同一个实例,在多页面使用时,会操作到同一个上下文对象。

## 能力信息

- 调用入口：`tt.getRecorderManager`
- 调用形式：同步
- 能力分类：`media/record`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/record/tt-get-recorder-manager

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `RecorderManager` | object | 未标注 | - | 1.0.0 | 通过 tt.getRecorderManager 获取的全局唯一的录音管理器。 |

## 返回实例：`RecorderManager`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `offError` | 取消监听 RecorderManager.onError 注册的事件处理函数。 | 1.0.0 | [原子能力说明](recorder-manager-off-error.md) |
| `offFrameRecorded` | 取消监听 RecorderManager.onFrameRecorded 注册的事件处理函数。 | 1.0.0 | [原子能力说明](recorder-manager-off-frame-recorded.md) |
| `offPause` | 取消监听 RecorderManager.onPause 中注册的事件处理函数。 | 1.0.0 | [原子能力说明](recorder-manager-off-pause.md) |
| `offResume` | 取消监听 RecorderManager.onResume 中绑定的事件处理函数。 | 1.0.0 | [原子能力说明](recorder-manager-off-resume.md) |
| `offStart` | 取消监听 RecorderManager.onStart 中绑定的事件处理函数。 | 1.0.0 | [原子能力说明](recorder-manager-off-start.md) |
| `offStop` | 取消监听录音结束事件 | 1.0.0 | [原子能力说明](recorder-manager-off-stop.md) |
| `onError` | 监听录音错误事件 | 1.0.0 | [原子能力说明](recorder-manager-on-error.md) |
| `onFrameRecorded` | 监听已录制完指定帧大小的文件事件。如果设置了 frameSize，则会回调此事件，不设置则不会回调 | 1.0.0 | [原子能力说明](recorder-manager-on-frame-recorded.md) |
| `onPause` | 监听录音暂停事件 | 1.0.0 | [原子能力说明](recorder-manager-on-pause.md) |
| `onResume` | 监听录音继续事件 | 1.0.0 | [原子能力说明](recorder-manager-on-resume.md) |
| `onStart` | 监听录音开始事件 | 1.0.0 | [原子能力说明](recorder-manager-on-start.md) |
| `onStop` | 监听录音结束事件 | 1.0.0 | [原子能力说明](recorder-manager-on-stop.md) |
| `pause` | 暂停录音 | 1.0.0 | [原子能力说明](recorder-manager-pause.md) |
| `resume` | 继续录音 | 1.0.0 | [原子能力说明](recorder-manager-resume.md) |
| `start` | 开始录音 | 1.0.0 | [原子能力说明](recorder-manager-start.md) |
| `stop` | 停止录音 | 1.0.0 | [原子能力说明](recorder-manager-stop.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.91&sdk_version=1.0.0.57&entry=pages/API/tt-get-recorder-manager&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getRecorderManager: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetRecorderManager(...args: unknown[]) {
  const result = taroRuntime.getRecorderManager(...args)
  console.log('tt.getRecorderManager result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
