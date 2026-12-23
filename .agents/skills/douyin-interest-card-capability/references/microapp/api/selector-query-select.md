# tt.SelectorQuery.select

在当前页面或自定义组件中选择第一个匹配选择器的节点，返回一个 NodesRef 对象实例，可以用于获取节点信息。

## 能力信息

- 调用入口：`tt.SelectorQuery.select`
- 调用形式：同步
- 能力分类：`ttml/selector-query`
- 最低基础库：`1.7.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/selector-query/selector-query-select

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

type SelectorQueryInstance = { select: (...args: unknown[]) => unknown }

export function callSelectorQuerySelect(
  instance: SelectorQueryInstance,
  ...args: unknown[]
) {
  const result = instance.select(...args)
  console.log('tt.SelectorQuery.select result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
