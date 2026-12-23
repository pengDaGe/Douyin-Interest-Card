# tt.openEcShop

提供跳转抖音小店店铺页能力，支持跳转店铺不同 tab 页。

## 能力信息

- 调用入口：`tt.openEcShop`
- 调用形式：异步
- 能力分类：`open-interface/e-commerce/member-operation`
- 最低基础库：`2.74.0.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/e-commerce/member-operation/openEcShop

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { openEcShop: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callOpenEcShop(...args: unknown[]) {
  const result = taroRuntime.openEcShop(...args)
  console.log('tt.openEcShop result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
