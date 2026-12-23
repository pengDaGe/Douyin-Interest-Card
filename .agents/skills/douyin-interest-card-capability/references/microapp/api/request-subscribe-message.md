# tt.requestSubscribeMessage

调起客户端订阅消息界面，返回用户订阅消息的操作结果。询问过用户的模板消息会被添加到用户的小程序设置页，用户可以在设置页面进行管理。

## 能力信息

- 调用入口：`tt.requestSubscribeMessage`
- 调用形式：异步
- 能力分类：`open-interface/subscribe-message`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/subscribe-message/tt-request-subscribe-message

## 使用前检查

- 使用限制：Tip：只允许在以下时机中调用：bindtap 事件、 tt.pay 回调函数；
Tip：最多一次可以传入三个模版 ID；
Tip：模版分为一次性模版和长期性模版，一次性模版 ID 和长期性模版 ID 不可同时使用；

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `tmplIds` | array | 是 | - | 1.73.0 | 需要订阅的消息模板的 id 的集合，最多支持传入三个 tmplId<br>在「 开放平台控制台 -进入对应小程序-能力-互动能力-消息管理-订阅消息」获取消息模版id |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.73.0 | 无 |
| `res.templateSettings` | object | 未标注 | - | 3.35.0 | 订阅结果 |
| `res.templateSettings.[TEMPLAT_ID]` | object | 未标注 | - | 3.35.0 | 用户勾选了的模板id |
| `res.templateSettings.[TEMPLAT_ID].status` | FieldType=12 | 未标注 | - | 3.35.0 | 订阅结果。 |
| `res.templateSettings.[TEMPLAT_ID].alwaysSubscribe` | boolean | 未标注 | - | 3.35.0 | 是否为长期订阅状态(当用户在弹窗中勾选了"总是保持以上选择，不再询问"，对应模板的订阅状态会变为长期状态，长期订阅状态的模板后续不会弹窗询问用户，直接返回用户上次的选择)。 |
| `res.templateSettings.[TEMPLAT_ID].allowReminderWay` | array | 未标注 | - | 3.35.0 | 返回模板支持的提醒方式对应的用户授权结果。 |
| `res.templateSettings.[TEMPLAT_ID].allowReminderWay.reminderType` | FieldType=12 | 未标注 | - | 3.35.0 | 提醒方式。 |
| `res.templateSettings.[TEMPLAT_ID].allowReminderWay.reminderStatus` | FieldType=12 | 未标注 | - | 3.35.0 | 提醒 授权结果。 |
| `res.errMsg` | string | 未标注 | - | 3.35.0 | "requestSubscribeMessage:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.73.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.73.0 | 接口调用失败错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 118505 | requestSubscribeMessage:fail auth deny | 拒绝授权 | 用户未授权消息推送，在合适的场景申请订阅消息 |
| 118501 | requestSubscribeMessage:fail template not exist or invalid | 模板无效 | 检查传入的模板id |
| 118509 | requestSubscribeMessage:fail templates switches all off | 所有模板都长期拒绝 | 所有模板都长期拒绝,开发者可通过tt.openSetting引导开发者去设置页开启 |
| 118599 | requestSubscribeMessage:fail invalid params | 入参无效 | 检查入参 |
| 118504 | requestSubscribeMessage:fail service error | 订阅失败 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 118591 | requestSubscribeMessage:fail Internal error xxx | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 118508 | requestSubscribeMessage:fail main switch off | 主开关关闭 | 主开关关闭,开发者可通过tt.openSetting引导开发者去设置页开启 |
| 118585 | requestSubscribeMessage:fail network unavailable | 无网调用 | 用户网络不佳，若此错误频繁出现建议加入超时重试逻辑 |
| 118506 | requestSubscribeMessage:fail login deny | 用户拒绝登录 | 用户拒绝登录 |
| 118502 | requestSubscribeMessage:fail template type not the same | 一次性模板和长期模板混用 | 一次性模板和长期模板混用 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-request-subscribe-message)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  tmplIds: unknown[]
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  requestSubscribeMessage: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callRequestSubscribeMessage(options: CapabilityOptions) {
  const result = taroRuntime.requestSubscribeMessage({
    ...options,
    success: (value) => {
      console.log('tt.requestSubscribeMessage success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.requestSubscribeMessage fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.requestSubscribeMessage return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
