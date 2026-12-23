# tt.checkShopMember

提供查询当前用户是否是指定店铺的会员能力，仅支持抖音 APP 和抖音极速版 APP。

## 能力信息

- 调用入口：`tt.checkShopMember`
- 调用形式：异步
- 能力分类：`open-interface/e-commerce/member-operation`
- 最低基础库：`2.74.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/e-commerce/member-operation/checkShopMember

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

无。

### `fail`

调用失败时的回调函数

无。

## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  checkShopMember: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCheckShopMember(options: CapabilityOptions) {
  const result = taroRuntime.checkShopMember({
    ...options,
    success: (value) => {
      console.log('tt.checkShopMember success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.checkShopMember fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.checkShopMember return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
