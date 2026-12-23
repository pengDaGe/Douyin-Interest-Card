# swiper

滑块视图容器。内部只允许使用 swiper-item 组件来描述具体滑块内容，否则会导致未定义的行为。

## 能力信息

- Taro 组件：`Swiper`
- 能力分类：`view-container`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/view-container/swiper

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Swiper`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- 与 `SwiperItem` 配套使用；指示点颜色使用 `rgb()` 或 `rgba()`。
- 轮播交互使用 `Swiper` 自身能力，不在业务层补充 `onTouchMove`、drag、pan 或 swipe 手势。
- `Swiper`、`SwiperItem` 及其子树使用正常文档流组织层级，不设置 `z-index`。
- 多项露出使用固定尺寸、`previousMargin`、`nextMargin` 或静态横向布局；`displayMultipleItems`、`easingFunction` 不属于当前 OpenCard 表面。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `indicatorDots` | boolean | 否 | false | 1.0.0 | 是否显示面板指示点。 |
| `indicatorColor` | unknown | 否 | rgba(0, 0, 0, .3) | 1.0.0 | 指示点颜色。 |
| `indicatorActiveColor` | unknown | 否 | rgba(0, 0, 0, 0) | 1.0.0 | 当前选中的指示点颜色。 |
| `autoplay` | boolean | 否 | false | 1.0.0 | 是否自动切换。 |
| `current` | number | 否 | 0 | 1.0.0 | 当前选中滑块的索引。 |
| `currentItemId` | string | 否 | - | 1.0.0 | 当前选中滑块的组件 id，不能与 current 属性同时指定。 |
| `interval` | number | 否 | 5000 | 1.0.0 | 自动切换时间间隔（ms）。 |
| `previousMargin` | string | 否 | - | 1.0.0 | 前边距，可以用露出前一项的一小部分，支持 px 和 rpx，默认单位是 px。 |
| `nextMargin` | string | 否 | - | 1.0.0 | 后边距，可用于露出后一项的一小部分，支持 px 和 rpx，默认单位是 px。 |
| `duration` | number | 否 | 500 | 1.0.0 | 滑动动画时长（ms）。 |
| `circular` | boolean | 否 | false | 1.0.0 | 是否循环播放（首尾衔接）。 |
| `vertical` | boolean | 否 | false | 1.0.0 | 滑块放置方向是否为竖直。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onChange` | function/event | 否 | - | 1.0.0 | current 改变时触发。 |
| `onAnimationFinish` | function/event | 否 | - | 1.0.0 | 动画结束时会触发 animationfinish 事件。 |
| `onTransition` | function/event | 否 | - | 1.20.0 | swiper-item 产生位移时触发 transition 事件。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Swiper, SwiperItem, Text, View } from '@tarojs/components';

const items = ['推荐', '热点', '关注'];

export default function SwiperDemo() {
  return (
    <Swiper
      className='card-swiper'
      indicatorDots
      circular
      indicatorColor='rgba(255, 255, 255, 0.4)'
      indicatorActiveColor='rgb(255, 255, 255)'
      onChange={(event) => console.log('swiper change', event.detail)}
    >
      {items.map((item) => (
        <SwiperItem key={item}>
          <View className='swiper-panel'><Text>{item}</Text></View>
        </SwiperItem>
      ))}
    </Swiper>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
