# tt.confirm

调用该 API 后，弹窗展示履约相关内容，用户点击后返回调用结果。

## 能力信息

- 调用入口：`tt.confirm`
- 调用形式：异步
- 能力分类：`industry/trading-system/performance`
- 最低基础库：`2.74.0.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/industry/trading-system/performance/confirm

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

type DouyinTaroRuntime = typeof Taro & { confirm: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callConfirm(...args: unknown[]) {
  const result = taroRuntime.confirm(...args)
  console.log('tt.confirm result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
