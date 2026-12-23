# swiper

滑块视图容器。内部只允许使用 swiper-item 组件来描述具体滑块内容，否则会导致未定义的行为。

## 能力信息

- 原生标签：`<swiper>`
- 能力分类：`view-container`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/view-container/swiper

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `indicator-dots` | boolean | 否 | false | 1.0.0 | 是否显示面板指示点。 |
| `indicator-color` | unknown | 否 | rgba(0, 0, 0, .3) | 1.0.0 | 指示点颜色。 |
| `indicator-active-color` | unknown | 否 | rgba(0, 0, 0, 0) | 1.0.0 | 当前选中的指示点颜色。 |
| `autoplay` | boolean | 否 | false | 1.0.0 | 是否自动切换。 |
| `current` | number | 否 | 0 | 1.0.0 | 当前选中滑块的索引。 |
| `current-item-id` | string | 否 | - | 1.0.0 | 当前选中滑块的组件 id，不能与 current 属性同时指定。 |
| `interval` | number | 否 | 5000 | 1.0.0 | 自动切换时间间隔（ms）。 |
| `previous-margin` | string | 否 | - | 1.0.0 | 前边距，可以用露出前一项的一小部分，支持 px 和 rpx，默认单位是 px。 |
| `next-margin` | string | 否 | - | 1.0.0 | 后边距，可用于露出后一项的一小部分，支持 px 和 rpx，默认单位是 px。 |
| `display-multiple-items` | number | 否 | 1 | 1.0.0 | 同时显示的滑块数量。 |
| `duration` | number | 否 | 500 | 1.0.0 | 滑动动画时长（ms）。 |
| `circular` | boolean | 否 | false | 1.0.0 | 是否循环播放（首尾衔接）。 |
| `vertical` | boolean | 否 | false | 1.0.0 | 滑块放置方向是否为竖直。 |
| `easing-function` | enum | 否 | default | 2.51.0 | 指定 swiper 切换缓动动画类型，详情见 easing-function 的合法值 。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindchange` | function/event | 否 | - | 1.0.0 | current 改变时触发。 |
| `bindanimationfinish` | function/event | 否 | - | 1.0.0 | 动画结束时会触发 animationfinish 事件。 |
| `bindtransition` | function/event | 否 | - | 1.20.0 | swiper-item 产生位移时触发 transition 事件。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Swiper, SwiperItem } from '@tarojs/components'

export default function SwiperDemo() {
  return (
    <Swiper indicatorDots>
      <SwiperItem>第一项</SwiperItem>
      <SwiperItem>第二项</SwiperItem>
    </Swiper>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
