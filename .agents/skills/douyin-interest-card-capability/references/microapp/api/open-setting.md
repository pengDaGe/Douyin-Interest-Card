# tt.openSetting

打开设置页面,返回用户设置过的授权结果。

## 能力信息

- 调用入口：`tt.openSetting`
- 调用形式：异步
- 能力分类：`open-interface/set`
- 最低基础库：`1.3.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/set/tt-open-setting

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `withSubscriptions` | boolean | 否 | false | 2.69.0 | 是否同时获取用户订阅消息的订阅状态，默认不获取。 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.3.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "openSetting:ok" |
| `res.authSetting` | object | 未标注 | - | 1.3.0 | 授权结果 AuthSetting |
| `res.subscriptionsSetting` | object | 未标注 | - | 2.69.0 | 订阅消息设置，接口参数withSubscriptions值为true时才会返回。<br>返回所有用户在弹窗中勾选了并点击同意或拒绝的模板订阅状态。 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.3.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.3.0 | "openSetting:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 115191 | openSetting:fail Internal error: no api callback | api无回调 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.133&entry=pages/API/tt-open-setting&codes_select=ttml,ttss,js&sdk_version=1.0.0.173)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  withSubscriptions?: boolean
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  openSetting: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenSetting(options: CapabilityOptions) {
  const result = taroRuntime.openSetting({
    ...options,
    success: (value) => {
      console.log('tt.openSetting success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.openSetting fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.openSetting return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
