# tt.createSelectorQuery

返回一个 SelectorQuery 的实例,该实例上有 select、 selectViewport 等方法用于选择页面节点或显示区域。

## 能力信息

- 原生 API：`tt.createSelectorQuery`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.createSelectorQuery`
- 能力分类：`ttml`
- 最低基础库：`1.7.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ttml/tt-create-selector-query

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.createSelectorQuery(...)` 使用当前卡片实例。
- 调用语义：返回链式对象；按对象自身的 `select`、`boundingClientRect`、`exec` 等方法继续调用。

## 参数

无。

## 返回值

返回 `SelectorQuery` 实例。实例属性和方法见下方说明。

## 返回实例：`SelectorQuery`

### 实例方法

| 方法 | 说明 | 最低基础库 |
| --- | --- | --- |
| `exec` | 执行所有的查询。查询结果按查询次序构成数组，在 callback 的第一个参数中返回 | 1.7.0 |
| `in` | 将选择器的选取范围更改为自定义组件 | 1.7.0 |
| `select` | 在当前页面下选择第一个匹配选择器 selector 的节点 | 1.7.0 |
| `selectAll` | 在当前页面下选择匹配选择器 selector 的所有节点 | 1.7.0 |
| `selectViewport` | 选择显示区域 | 1.7.0 |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```tsx
import { View } from '@tarojs/components';
import { useCardTaro } from '@tarojs/taro';

export default function SelectorQueryDemo() {
  useCardTaro((taro) => {
    taro.createSelectorQuery()
      .select('#capability-target')
      .boundingClientRect()
      .exec((result) => console.log('createSelectorQuery success', result));
  });

  return <View id='capability-target'>待测节点</View>;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
