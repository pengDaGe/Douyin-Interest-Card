# tt.createCameraContext

创建并返回 camera 上下文 CameraContext 对象，cameraContext 与页面的 camera 组件绑定，一个页面只能有一个 camera ，通过它可以操作对应的组件。

## 能力信息

- 调用入口：`tt.createCameraContext`
- 调用形式：同步
- 能力分类：`media/camera`
- 最低基础库：`1.78.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/camera/tt-create-camera-context

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `CameraContext` | object | 未标注 | - | 1.78.0 | CameraContext |

## 返回实例：`CameraContext`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `onCameraFrame` | 监听 camera 的实时帧数据 | 1.78.0 | [原子能力说明](camera-context-on-camera-frame.md) |
| `setZoom` | 设置 camera 的缩放级别 | 1.78.0 | [原子能力说明](camera-context-set-zoom.md) |
| `startRecord` | 开始录像 | 2.41.0 | [原子能力说明](camera-context-start-record.md) |
| `stopRecord` | 结束录像 | 2.41.0 | [原子能力说明](camera-context-stop-record.md) |
| `takePhoto` | 拍摄照片 | 2.41.0 | [原子能力说明](camera-context-take-photo.md) |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/camera/tt-create-camera-context)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createCameraContext: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateCameraContext(...args: unknown[]) {
  const result = taroRuntime.createCameraContext(...args)
  console.log('tt.createCameraContext result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
