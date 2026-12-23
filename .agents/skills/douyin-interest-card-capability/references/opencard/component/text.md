# text

文本组件。

## 能力信息

- Taro 组件：`Text`
- 能力分类：`basic-content`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/basic-content/text

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Text`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。

- OpenCard 中，`Text` 默认按块级元素展示；需要同行展示多个文本时，使用一个父 `Text` 包裹多个子 `Text`。当前属性范围不包含 `space`，`decode` 设置无效，HTML 实体始终解码。
- OpenCard 用法：当前属性范围不包含 `selectable`、`userSelect`。连续空格和换行通过真实文案、CSS `white-space` 或布局节点表达，其他布局由外层 `View` 承担。

## OpenCard 可用属性

无组件专属项。

## OpenCard 可用事件

无组件专属项。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Text, View } from '@tarojs/components';

export default function TextDemo() {
  return (
    <View>
      <Text>兴趣卡正文</Text>
      <Text className='card-caption'>更新时间：刚刚</Text>
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
