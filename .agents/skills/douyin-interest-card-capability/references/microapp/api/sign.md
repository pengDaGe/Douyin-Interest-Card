# tt.sign

调用该 API 后，会唤起签约页面，用户签约授权后返回调用结果。

## 能力信息

- 调用入口：`tt.sign`
- 调用形式：异步
- 能力分类：`industry/credit-products`
- 最低基础库：`2.74.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/industry/credit-products/sign

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `businessType` | number | 是 | - | 2.74.0 | 预授权模式，枚举值<br>1 - 信用免押<br>2 - 周期代扣 |
| `orderId` | string | 是 | - | 2.74.0 | 订单 id，平台签约单号<br>businessType = 1 即信用免押时，orderId 为服务端 OpenAPI 下单返回<br>businessType = 2 即周期代扣时，orderId为调用 tt.createSignOrder 成功回调中返回的authOrderId |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `errMsg` | string | 未标注 | - | 2.74.0 | "sign:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `errNo` | string | 未标注 | - | 2.74.0 | 错误码 |
| `errMsg` | string | 未标注 | - | 2.74.0 | ＂sign:fail ＂ ＋ 详细错误信息 |
| `code` | number | 未标注 | - | 2.74.0 | 当 businessType ＝ 2 时返回<br>code ＝ -1: 订单状态未知，请开发者自行调用 签约单查询接口 查询<br>code ＝ 4: 签约/支付取消 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 21100 | sign:fail open pay score fail | 开通失败 | - |
| 10301 | sign:fail feature is not supported in app | 方法不支持 | - |
| 20000 | sign:fail expect params.businessType to be one of 1, but got undefined | businessType 未传。参数异常，其他字段校验也会有类似错误信息 | - |
| 20000 | 订单不存在 | 检查 orderId 是否正确 | - |
| 10000 | 参数错误 | 对照错误提示和接口字段定义，检查对应的参数 | - |
| 11001 | 访问未授权 | 请检查 orderId 所属的用户与当前登录的用户是否一致 | - |
| 12001 | 操作过于频繁，请稍后再试 | 请等待 2-3 秒后，再重试 | - |
| 12002 | 您涉及违规操作，暂时无法使用该功能 | 风控策略拦截，请联系客服或已对接的运营 | - |
| 13000 | 系统错误 | 请重试，若多次重试仍然报错，请联系 oncall | - |
| 26001 | 签约单已过期，请重新发起 | 订单已过期，请重新下单 | - |
| 26001 | 支付单已过期，请重新发起 | 订单已过期，请重新下单 | - |
| 32012 | 暂无调用权限 | 请咨询周期代扣对接的运营处理 | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  businessType: number
  orderId: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  sign: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSign(options: CapabilityOptions) {
  const result = taroRuntime.sign({
    ...options,
    success: (value) => {
      console.log('tt.sign success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.sign fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.sign return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
