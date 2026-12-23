# tt.sendSms

调用该 API 可以调起系统短信发送页面

## 能力信息

- 调用入口：`tt.sendSms`
- 调用形式：异步
- 能力分类：`device/sms`
- 最低基础库：`2.74.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/sms/tt-send-sms

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `phoneNumber` | string | 否 | - | 2.74.0 | 预填到发送短信面板的号码 |
| `content` | string | 否 | - | 2.74.0 | 预填到短信发送面板的消息 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.74.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.74.0 | "sendSms:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.74.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.74.0 | "sendSms:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 147495 | sendSms:fail cancel | 用户取消 | 用户取消，不需要特殊处理 |
| 147499 | sendSms:fail params.phoneNumber should xxx | 电话号格式不对 | 电话号格式不对 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/sms/tt-send-sms/&prevLink=此处贴链接)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  phoneNumber?: string
  content?: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  sendSms: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSendSms(options: CapabilityOptions) {
  const result = taroRuntime.sendSms({
    ...options,
    success: (value) => {
      console.log('tt.sendSms success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.sendSms fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.sendSms return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
