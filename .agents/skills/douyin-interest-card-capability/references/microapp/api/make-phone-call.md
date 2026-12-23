# tt.makePhoneCall

调用系统拨号能力。iOS 会拉起系统弹窗，用户需二次点击跳转到拨号页，Android 直接拉起拨号页并预填号码。生服行业小程序在绑定了来客账号(具体参考 生活服务行业角色认证说明 )后会增加中间号能力，拨打方点击拨打后，会调起一个中间号码去呼叫被叫方。

## 能力信息

- 调用入口：`tt.makePhoneCall`
- 调用形式：异步
- 能力分类：`device/phone-call`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/phone-call/tt-make-phone-call

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `phoneNumber` | string | 是 | -- | 1.0.0 | 电话号码，仅可包含数字 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "makePhoneCall:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "makePhoneCall:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 113201 | The telephone service failed to be called. | 电话拨打失败 | - |
| 113202 | operation time out | 监听超时 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 113203 | previous API call not finished yet | 上一次电话拨打未结束 | 拨打结束后再调用 |
| 113279 | api scope is not declared in the privacy agreement | 没有在隐私协议声明里声明使用 拨打电话 信息 | 请检查隐私协议配置是否正确 |
| 113280 | privacy permission is not authorized | 隐私协议授权拒绝 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 113291 | occur internal error | 打开小程序定制lynx动态容器失败 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 113292 | occur native exception | 打开小程序定制lynx动态容器失败 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 113294 | app in background | 小程序在后台 | - |
| 113295 | cancel | 用户取消 | - |
| 113297 | login canceled by user | 用户未登录情况下取消登录 | - |
| 113299 | phoneNumber is invalid | 参数错误 | 请根据错误信息修改参数类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/phone-call/tt-make-phone-call&prevLink=https://developer.open-douyin.com/ide/minicode/Jm45q8E)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  phoneNumber: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  makePhoneCall: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callMakePhoneCall(options: CapabilityOptions) {
  const result = taroRuntime.makePhoneCall({
    ...options,
    success: (value) => {
      console.log('tt.makePhoneCall success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.makePhoneCall fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.makePhoneCall return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
