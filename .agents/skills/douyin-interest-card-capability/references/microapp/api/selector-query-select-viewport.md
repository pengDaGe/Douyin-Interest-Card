# tt.SelectorQuery.selectViewport

选择显示区域。可用于获取显示区域的尺寸、滚动位置等信息。

## 能力信息

- 调用入口：`tt.SelectorQuery.selectViewport`
- 调用形式：同步
- 能力分类：`ttml/selector-query`
- 最低基础库：`1.7.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/selector-query/selector-query-select-viewport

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

type SelectorQueryInstance = { selectViewport: (...args: unknown[]) => unknown }

export function callSelectorQuerySelectViewport(
  instance: SelectorQueryInstance,
  ...args: unknown[]
) {
  const result = instance.selectViewport(...args)
  console.log('tt.SelectorQuery.selectViewport result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
