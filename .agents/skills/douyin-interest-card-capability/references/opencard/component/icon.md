# icon

图标。

## 能力信息

- Taro 组件：`Icon`
- 能力分类：`basic-content`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/basic-content/icon

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Icon`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `type` | enum | 是 | - | 1.0.0 | icon 的类型 |
| `size` | number | 否 | 23 | 1.0.0 | 图标大小，单位 px。 |
| `color` | string | 否 | - | 1.0.0 | 图标颜色，使用 CSS 颜色值。 |

## OpenCard 可用事件

无组件专属项。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Icon, View } from '@tarojs/components';

export default function IconDemo() {
  return (
    <View>
      <Icon type='success' size={24} color='#34C759' />
      <Icon type='warn' size={24} color='#FF9500' />
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
