# tt.openEcGood

提供从小程序跳转到小店商品详情页的能力。

## 能力信息

- 调用入口：`tt.openEcGood`
- 调用形式：异步
- 能力分类：`open-interface/e-commerce/shopping-guide-deal`
- 最低基础库：`2.74.0.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/e-commerce/shopping-guide-deal/tt-open-ec-good

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `promotionId` | string | 是 | -- | 1.83.0 | 具体商品的 id |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  promotionId: string
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  openEcGood: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenEcGood(options: CapabilityOptions) {
  const result = taroRuntime.openEcGood({
    ...options,
  })
  console.log('tt.openEcGood return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
