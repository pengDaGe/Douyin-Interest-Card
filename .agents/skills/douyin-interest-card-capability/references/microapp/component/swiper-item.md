# swiper-item

滑块视图容器子项，仅可放置在 swiper 组件中，宽高自动设置为 100%。

## 能力信息

- 原生标签：`<swiper-item>`
- 能力分类：`view-container`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/view-container/swiper-item

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `item-id` | string | 否 | - | 1.0.0 | 该 swiper-item 的标识符 |

## 事件

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 150901 | can only be used as child of | 使用错误 | 只能被使用在 标签中 |

## Taro 代码示例

```tsx
import { SwiperItem } from '@tarojs/components'

export default function SwiperItemDemo() {
  return <SwiperItem>能力示例</SwiperItem>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
