# tt.NodesRef.boundingClientRect

添加节点的相关信息的查询，在 fields 中指定需要获取的字段。

## 能力信息

- 调用入口：`tt.NodesRef.boundingClientRect`
- 调用形式：同步
- 能力分类：`ttml/nodesref`
- 最低基础库：`1.7.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/nodesref/nodesref-bounding-client-rect

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `Taro.createSelectorQuery().select(selector) 返回的实例` 取得 `NodesRef` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type NodesRefInstance = { boundingClientRect: (...args: unknown[]) => unknown }

export function callNodesRefBoundingClientRect(
  instance: NodesRefInstance,
  ...args: unknown[]
) {
  const result = instance.boundingClientRect(...args)
  console.log('tt.NodesRef.boundingClientRect result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
