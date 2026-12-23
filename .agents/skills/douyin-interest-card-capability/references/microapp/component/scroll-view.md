# scroll-view

可滚动视图区域，可实现横向滚动和竖向滚动。使用竖向滚动时，需要给定一个固定高度，可以通过 ttss 来设置 height。组件属性的长度单位支持 px 和 rpx。

## 能力信息

- 原生标签：`<scroll-view>`
- 能力分类：`view-container`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/view-container/scroll-view

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `scroll-x` | boolean | 否 | false | 1.0.0 | 允许横向滚动。 |
| `scroll-y` | boolean | 否 | false | 1.0.0 | 允许竖向滚动。 |
| `scroll-with-animation` | boolean | 否 | false | 1.0.0 | 在设置滚动条位置时使用动画过渡。 |
| `upper-threshold` | number | 否 | 50 | 1.0.0 | 距顶部/左边多远时（单位 px），触发 scrolltoupper 事件。 |
| `lower-threshold` | number | 否 | 50 | 1.0.0 | 距底部/右边多远时（单位 px），触发 scrolltolower 事件。 |
| `scroll-top` | number | 否 | - | 1.0.0 | 设置内容垂直滚动的像素数。 |
| `scroll-left` | number | 否 | - | 1.0.0 | 设置内容水平滚动的像素数。 |
| `scroll-into-view` | string | 否 | - | 1.0.0 | 值应为某子元素 id（id 不能以数字开头）。设置哪个方向可滚动，则在哪个方向滚动到该元素。 |
| `refresher-enabled` | boolean | 否 | false | 2.90.0 | 开启自定义下拉刷新。 |
| `refresher-default-style` | string | 否 | black | 2.90.0 | 设置自定义下拉刷新默认样式，可选值：'black' / 'white' / 'none' 。 |
| `refresher-background` | string | 否 | #FFF | 2.90.0 | 设置自定义下拉刷新区域背景颜色。 |
| `refresher-threshold` | number | 否 | 55 | 2.90.0 | 设置自定义下拉刷新阈值 (同时设置 refresher-default-style 属性为 none 后生效)。 |
| `refresher-triggered` | boolean | 否 | false | 2.90.0 | 设置当前下拉刷新状态，true 表示下拉刷新已经被触发，false 表示下拉刷新未被触发。 |
| `enhanced` | boolean | 否 | false | 2.90.0 | 启用 scroll-view 增强特性。 |
| `bounces` | boolean | 否 | true | 2.90.0 | iOS 下 scroll-view 边界弹性控制 (同时开启 enhanced 属性后生效)。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindscroll` | function/event | 否 | - | 1.0.0 | 滚动时触发。 |
| `bindscrolltoupper` | function/event | 否 | - | 1.0.0 | 滚动到顶部/左边。 |
| `bindscrolltolower` | function/event | 否 | - | 1.0.0 | 滚动到底部/右边。 |
| `bindrefresherpulling` | function/event | 否 | - | 2.90.0 | 自定义下拉刷新控件被下拉。 |
| `bindrefresherrefresh` | function/event | 否 | - | 2.90.0 | 自定义下拉刷新被触发。 |
| `bindrefresherrestore` | function/event | 否 | - | 2.90.0 | 自定义下拉刷新被复位。 |
| `bindrefresherabort` | function/event | 否 | - | 2.90.0 | 自定义下拉刷新被中止。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 150701 | scroll-into-view="xxx" is not a valid value. | scroll-into-view属性是一个无效的值 | 开发者自查，不能以数字开头 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&entry=pages/component/scroll-view&codes_select=ttml,ttss,js)

```tsx
import { ScrollView } from '@tarojs/components'

export default function ScrollViewDemo() {
  return <ScrollView scrollY style={{ height: '300px' }}>能力示例</ScrollView>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
