# tt.onNeedPrivacyAuthorization

监听隐私接口需要用户授权事件。当需要用户进行隐私授权时会触发。触发该事件时，开发者需要弹出隐私协议说明，并在用户同意或拒绝授权后调用回调接口 resolve 触发原隐私接口或组件继续执行。隐私合规开发指南详情可见 《 小程序隐私协议开发指南 》

## 能力信息

- 调用入口：`tt.onNeedPrivacyAuthorization`
- 调用形式：同步
- 能力分类：`open-interface/privacy`
- 最低基础库：`3.19.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/privacy/tt-onNeedPrivacyAuthorization

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 3.19.0 | 隐私接口需要用户授权事件的监听函数 |
| `callback.resolve` | function/event | 是 | - | 3.19.0 | 隐私授权结果回调接口。​<br>当触发 onNeedPrivacyAuthorization 事件时，触发该事件的隐私接口或组件会处于 pending 状态。​<br>如果调用 resolve({ buttonId: 'agree-btn'， event:'agree' })，则触发当前 onNeedPrivacyAuthorization 事件的原隐私接口或组件会继续执行。其中 buttonId 为隐私同意授权按钮的 id，为确保用户有同意的操作，基础库会检查对应的同意按钮是否被点击过。(Tips: 需要在 <button open-type="agreePrivacyAuthorization"> 组件的 bindagreeprivacyauthorization 事件触发后再调用 resolve({ buttonId: 'agree-btn'， event:'agree' }))​<br>如果调用 resolve({ event: 'disagree' })，则触发当前 onNeedPrivacyAuthorization 事件的原隐私接口或组件会失败并返回 API:fail privacy permission is not authorized 的错误信息。​ |
| `callback.resolve.params` | object | 是 | - | 3.19.0 | resolve内的参数 |
| `callback.resolve.params.event` | enum | 是 | - | 3.19.0 | ​用户操作类型​ |
| `callback.resolve.params.buttonId` | string | 否 | - | 3.19.0 | ​同意授权按钮的 id （仅 event=agree 时必填）​ |
| `callback.eventInfo` | object | 是 | - | 3.19.0 | eventInfo 是 onNeedPrivacyAuthorization 的第二个回调参数，表示触发本次 onNeedPrivacyAuthorization 事件的关联信息​ |
| `callback.eventInfo.referrer` | string | 是 | - | 3.19.0 | ​触发本次 onNeedPrivacyAuthorization 事件的接口或组件名（例如："getUserProfile", "button-getPhoneNumber") |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type PrivacyAuthorizationResult =
  | { event: 'agree'; buttonId: string }
  | { event: 'disagree' }
type PrivacyAuthorizationResolve = (result: PrivacyAuthorizationResult) => void
type PrivacyAuthorizationListener = (
  resolve: PrivacyAuthorizationResolve,
  eventInfo: { referrer: string },
) => void
type DouyinTaroRuntime = typeof Taro & {
  onNeedPrivacyAuthorization: (listener: PrivacyAuthorizationListener) => void
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnNeedPrivacyAuthorization(listener: PrivacyAuthorizationListener) {
  taroRuntime.onNeedPrivacyAuthorization(listener)
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
