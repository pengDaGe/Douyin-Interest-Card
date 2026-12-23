# tt.requestOrder

提供预下单能力，开发者通过调用该方法生成订单，返回订单号和订单信息。

## 能力信息

- 调用入口：`tt.requestOrder`
- 调用形式：异步
- 能力分类：`industry/trading-system/pre-order`
- 最低基础库：`2.51.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/industry/trading-system/pre-order/create-order

## 使用前检查

- 使用限制：最低支持版本上注明行业 SDK ，表示仅在行业 SDK 上才支持，需要在代码中配置行业 SDK 的权限： 行业 SDK 的权限配置 。当完成行业 SDK 的权限配置后，可通过 tt.canIUse('requestOrder') 判断该 API 是否可用。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `data` | string | 是 | 无 | 2.74.0 | 由开发者服务端返回， 生成方式见 此文档 |
| `byteAuthorization` | string | 是 | 无 | 2.74.0 | 由开发者服务端返回， 生成方式见 此文档 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `orderId` | string | 未标注 | - | 2.74.0 | 抖音开放平台内部的交易订单号，拉起收银台的参数，示例：motb123456789 |
| `itemOrderList` | object | 未标注 | - | 2.74.0 | item单信息 |
| `itemOrderList.itemOrderId` | string | 未标注 | - | 2.74.0 | 交易系统商品单号，示例：motb874637654774 |
| `itemOrderList.skuId` | string | 未标注 | - | 2.74.0 | 商品id，开发者下单时传入的商品id |
| `itemOrderList.itemOrderAmount` | number | 未标注 | - | 2.74.0 | item单实付金额 |
| `logId` | string | 未标注 | - | 2.74.0 | 可供服务端排查问题 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `errNo` | string | 未标注 | - | 2.74.0 | 错误码，对应信息可查看 errNo 说明 |
| `errMsg` | string | 未标注 | - | 2.74.0 | 错误信息提示 |
| `errLogId` | string | 未标注 | - | 2.74.0 | 当下单失败时会提供该数据，可供服务端排查问题 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 10000 | requestOrder:fail 参数错误 | 参数错误 | - |
| 10000 | requestOrder:fail 商品不符合行业要求 | 商品类型与小程序所属行业不符。请仔细阅读 接入规范 ，查看所属行业可交易的商品类型后修正参数 | - |
| 10401 | requestOrder:fail internal error | 请求异常，可重试或升级APP | - |
| 11004 | requestOrder:fail 签名参数异常 | 请检查byteAuthorization，若不是'SHA256-RSA2048 '开头的格式，请使用下方示例代码生成。 | - |
| 11004 | requestOrder:fail 签名校验异常 | 请参考 加签问题FAQ 进行自查 | - |
| 11001 | requestOrder:fail 访问未授权 | 该JSAPI依赖用户登录，使用前请确保用户已经完成登录 | - |
| 12002 | requestOrder:fail 账号行为异常 | 账号行为异常 | - |
| 13000 | requestOrder:fail 系统错误 | 系统错误；<br>可能情况较多，建议重试；若还重复报错，可以拉 Oncall 排查具体原因。 | - |
| 21016 | requestOrder:fail 外部单号已存在 | 外部单号已存在 | - |
| 21046 | requestOrder:fail 订单收款商户号不合法 | 订单收款商户号不合法 | - |
| 21550 | requestOrder:fail not login | 请用真机调试或者参考 常见问题 | - |
| 26003 | requestOrder:fail 相关接口已被封禁,具体原因可进入「控制台-小程序-健康-违规记录」进行查询 | 相关接口已被封禁,具体原因可进入「控制台-小程序-健康-违规记录」进行查询 | - |
| 26003 | requestOrder:fail 无下单权限 | 当前场景无下单权限，具体可咨询对接运营 | - |
| 26005 | requestOrder:fail 无可用支付方式 | 无可用支付方式 | - |
| 26006 | requestOrder:fail 商户号与小程序的支付产品不一致 | 商户号与小程序的支付产品不一致 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/T53QMhHlV8M)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  data: string
  byteAuthorization: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  requestOrder: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callRequestOrder(options: CapabilityOptions) {
  const result = taroRuntime.requestOrder({
    ...options,
    success: (value) => {
      console.log('tt.requestOrder success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.requestOrder fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.requestOrder return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
