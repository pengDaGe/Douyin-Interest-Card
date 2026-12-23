# camera

相机组件。该组件为 原生组件 。通过 tt.createCameraContext 可以获取相机上下文操作相机。

## 能力信息

- 原生标签：`<camera>`
- 能力分类：`media-component`
- 最低基础库：`1.78.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/media-component/camera

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `mode` | enum | 否 | normal | 2.41.0 | 模式，不支持动态修改，详情见 mode 的合法值 。 |
| `resolution` | enum | 否 | medium | 1.78.0 | 分辨率，不支持动态修改，详情见 resolution 的合法值 。 |
| `device-position` | enum | 否 | back | 1.78.0 | 摄像头朝向，详情见 device-position 的合法值 。 |
| `flash` | enum | 否 | off | 2.4.0 | 闪光灯，详情见 flash 的合法值 。 |
| `frame-size` | enum | 否 | medium | 1.78.0 | 指定期望的相机帧数据尺寸，详情见 frame-size 的合法值 。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindinitdone` | function/event | 否 | 无 | 1.78.0 | 相机初始化完成时触发，e.detail = {maxZoom}。 |
| `binderror` | function/event | 否 | 无 | 1.78.0 | 用户不允许使用摄像头或相机异常时触发。 |
| `bindstop` | function/event | 否 | 无 | 1.78.0 | 摄像头在非正常终止时触发，如退出后台/跳转页面/电话中断等情况。 |
| `bindscancode` | function/event | 否 | 无 | 2.41.0 | 在扫码识别成功时触发，仅在 mode=scanCode 时生效。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 148090 | insertCamera:fail auth deny | 用户拒绝相机授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 148089 | insertCamera:fail system auth deny | 用户拒绝授权系统权限 | 用户未授予系统权限，请引导用户按需授权 |
| 148092 | insertCamera:fail native exception xxx | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 148079 | api scope is not declared in the privacy agreement | scope能力不在隐私协议内 | - |
| 148006 | insertCamera:fail no camera with specified position | 用户没有位置匹配的摄像头 | - |
| 148004 | insertCamera:fail no authorized camera | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 | - |
| 148003 | insertCamera:fail camera already exist | 请不要重复创建camera | - |
| 148080 | insertCamera:fail privacy permission is not authorized | 隐私协议授权拒绝 | 用户未授权隐私协议，请引导用户按需授权 |
| 148091 | Internal error | 内部错误，指内部错误，但不需要给开发者感知具体错误原因 | - |

## Taro 代码示例

```tsx
import { Camera } from '@tarojs/components'

export default function CameraDemo() {
  return <Camera devicePosition='back' flash='auto' />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
