# tt.pay

调起字节小程序收银台进行支付。开发接入之前,请先完成商户入驻流程,详细文档见：小程序担保支付接入准备。

## 能力信息

- 调用入口：`tt.pay`
- 调用形式：异步
- 能力分类：`open-interface/pay`
- 最低基础库：`1.19.4`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/pay/tt-pay

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `orderInfo` | object | 是 | - | 1.19.4 | 调起小程序支付收银台的订单信息。该对象的值由开发者服务端调用小程序服务端下单接口生成，详见 预下单接口 |
| `service` | number | 是 | - | 1.19.4 | 固定值：5（拉起小程序收银台） |
| `_debug` | number | 否 | 0 | 1.19.4 | 仅限调试用，上线前去掉该参数。_debug=1 时，微信支付期间可以看到中间报错信息，方便调试 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 157401 | host login fail | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 157402 | payment risk exists | 未通过风控检测 | - |
| 157403 | fail to open cashier | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 157404 | fail to open cashier | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 157405 | fail to open cashier | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 157406 | permission denied | 参数service 为 1、3、4 时，需要在白名单内才能用 | - |
| 157407 | Fail to inlinePay, lost channelParams | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 157408 | Fail to confirm pay | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 157409 | unknown channel code | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 157410 | ali cashier error | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 157411 | wx cashier error | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 157412 | wechat is not installed | 微信没有安装，请安装微信 | - |
| 157413 | alipay is not installed | 支付宝没有安装，请安装支付宝 | - |
| 157414 | call tt.pay in parallel | 避免重复调用 | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  orderInfo: Record<string, unknown>
  service: number
  _debug?: number
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  pay: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callPay(options: CapabilityOptions) {
  const result = taroRuntime.pay({
    ...options,
  })
  console.log('tt.pay return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
