# tt.NodesRef.fields

保留当前页面，跳转到应用内的某个页面，但是不能跳转到 tabBar 页面，使用 tt.navigateBack 可以返回到原页面。

## 能力信息

- 调用入口：`tt.NodesRef.fields`
- 调用形式：同步
- 能力分类：`ttml/nodesref`
- 最低基础库：`1.7.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/nodesref/nodesref-filelds

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `id` | boolean | 否 | false | 1.7.0 | 是否返回节点的 ID |
| `dataset` | boolean | 否 | false | 1.7.0 | 是否返回节点的 dataset |
| `rect` | boolean | 否 | false | 1.7.0 | 是否返回节点布局位置（left、right、top、bottom） |
| `size` | boolean | 否 | false | 1.7.0 | 是否返回节点尺寸（width、height） |
| `scrollOffset` | boolean | 否 | false | 1.7.0 | 是否返回节点的滚动位置信息（scrollLeft、scrollTop），节点必须是 scroll-view 或者 viewport |
| `node` | boolean | 否 | false | 1.78.0 | 是否返回节点对应的 Node 实例，当前仅支持新方案 canvas 实例的获取 |
| `computedStyle` | unknown | 否 | [] | 2.13.0 | 指定样式名列表，返回节点对应样式名的当前值 |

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

type CapabilityOptions = {
  id?: boolean
  dataset?: boolean
  rect?: boolean
  size?: boolean
  scrollOffset?: boolean
  node?: boolean
  computedStyle?: unknown
  [key: string]: unknown
}

type NodesRefInstance = {
  fields: (options: CapabilityOptions) => unknown
}

export function callNodesRefFields(
  instance: NodesRefInstance,
  options: CapabilityOptions,
) {
  const result = instance.fields({
    ...options,
  })
  console.log('tt.NodesRef.fields return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
