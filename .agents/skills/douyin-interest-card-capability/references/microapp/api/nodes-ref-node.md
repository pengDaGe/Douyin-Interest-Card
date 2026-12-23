# tt.NodesRef.node

获取 Node 节点实例。目前仅支持 Canvas 的获取。
如果提供了 callback 回调函数，在执行 SelectQuery.exec 方法后，节点信息会在 callback 中返回。

## 能力信息

- 调用入口：`tt.NodesRef.node`
- 调用形式：同步
- 能力分类：`ttml/nodesref`
- 最低基础库：`1.78.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/nodesref/nodesref-node

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 否 | - | 1.78.0 | 回调函数 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `SelectorQuery` | object | 未标注 | - | 1.78.0 | SelectorQuery |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.157&codes_select=js,ttml,ttss&entry=pages/API/nodesref-node)

先通过 `Taro.createSelectorQuery().select(selector) 返回的实例` 取得 `NodesRef` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type NodesRefInstance = { node: (...args: unknown[]) => unknown }

export function callNodesRefNode(
  instance: NodesRefInstance,
  ...args: unknown[]
) {
  const result = instance.node(...args)
  console.log('tt.NodesRef.node result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
