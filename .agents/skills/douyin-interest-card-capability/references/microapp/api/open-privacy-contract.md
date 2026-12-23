# tt.openPrivacyContract

跳转至隐私协议页面。隐私合规开发指南详情可见 《 小程序隐私协议开发指南 》

## 能力信息

- 调用入口：`tt.openPrivacyContract`
- 调用形式：异步
- 能力分类：`open-interface/privacy`
- 最低基础库：`3.19.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/privacy/tt-openPrivacyContract

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "openPrivacyContract:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "openPrivacyContract:fail" + 详细错误信息 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/open-interface/privacy/tt-open-privacy-contract)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  openPrivacyContract: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenPrivacyContract(options: CapabilityOptions) {
  const result = taroRuntime.openPrivacyContract({
    ...options,
    success: (value) => {
      console.log('tt.openPrivacyContract success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.openPrivacyContract fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.openPrivacyContract return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
