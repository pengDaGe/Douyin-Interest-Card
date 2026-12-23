# tt.SelectorQuery.in

将节点的选取范围更改为指定的自定义组件内。未使用 SelectorQuery.in 的场景下，并不会选取任何自定义组件内的节点。

## 能力信息

- 调用入口：`tt.SelectorQuery.in`
- 调用形式：同步
- 能力分类：`ttml/selector-query`
- 最低基础库：`1.7.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/selector-query/selector-query-in

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `Taro.createSelectorQuery()` 取得 `SelectorQuery` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type SelectorQueryInstance = { in: (...args: unknown[]) => unknown }

export function callSelectorQueryIn(
  instance: SelectorQueryInstance,
  ...args: unknown[]
) {
  const result = instance.in(...args)
  console.log('tt.SelectorQuery.in result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
