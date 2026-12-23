# tt.login

调用该 API 可以获取用户临时的登录凭证。Codelab 教程，请参考 30分钟搞定小程序登录 。

## 能力信息

- 调用入口：`tt.login`
- 调用形式：异步
- 能力分类：`open-interface/log-in`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/log-in/tt-login

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `force` | boolean | 否 | true | 1.0.0 | 未登录时, 是否强制调起登录框 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.code` | string | 未标注 | - | 1.0.0 | 临时登录凭证, 有效期 5 分钟。开发者可以通过在服务端调用 登录凭证校验接口 换取 openid 和 session_key 等信息。 |
| `res.isLogin` | boolean | 未标注 | - | 1.0.0 | 判断在当前 APP（头条、抖音等）是否处于登录状态。 |
| `res.anonymousCode` | string | 未标注 | - | 1.0.0 | 用于标识当前设备, 无论登录与否都会返回, 有效期 5 分钟。 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "login:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "login:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 113001 | login:fail host login fail | 用户取消宿主登录 | 用户取消宿主登录，无需关注 |
| 113094 | login:fail app in background | 用户错误，用户将小程序退至后台导致此错误 | 小程序在后台时，该api无法调用。建议您在调用此 api 前使用 tt.onAppHide 方法判断小程序是否已经进入后台，并只有在小程序在前台时才进行调用 |
| 113085 | login:fail network unavailable | 用户错误 | 用户网络不佳，若此错误频繁出现建议加入超时重试逻辑 |
| 113091 | login:fail Internal error %s | 内部错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 113002 | login:fail service error %s（Android特有） | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 113002 | login:fail service error %s (IOS 特有) | 用户网络问题 | - |
| 113002 | service error:${err_tips},errCode=${err_no} | 登录接口报错 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqevAA)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  force?: boolean
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  login: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callLogin(options: CapabilityOptions) {
  const result = taroRuntime.login({
    ...options,
    success: (value) => {
      console.log('tt.login success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.login fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.login return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
