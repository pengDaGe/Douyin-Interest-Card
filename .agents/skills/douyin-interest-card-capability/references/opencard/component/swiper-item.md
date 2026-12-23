# swiper-item

滑块视图容器子项，仅可放置在 swiper 组件中，宽高自动设置为 100%。

## 能力信息

- Taro 组件：`SwiperItem`
- 能力分类：`view-container`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/view-container/swiper-item

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `SwiperItem`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- 作为 `Swiper` 的直接子节点使用，每个轮播项承载一屏内容。
- `SwiperItem` 及其子树使用正常文档流组织层级，不设置 `z-index`；轮播交互由父级 `Swiper` 提供。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `itemId` | string | 否 | - | 1.0.0 | 该 swiper-item 的标识符 |

## OpenCard 可用事件

无组件专属项。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 150901 | can only be used as child of | 使用错误 | 只能被使用在 标签中 |

## Taro 代码示例

```tsx
import { Swiper, SwiperItem, Text, View } from '@tarojs/components';

export default function SwiperItemDemo() {
  return (
    <Swiper currentItemId='summary'>
      <SwiperItem itemId='summary'>
        <View><Text>摘要</Text></View>
      </SwiperItem>
      <SwiperItem itemId='detail'>
        <View><Text>详情</Text></View>
      </SwiperItem>
    </Swiper>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
