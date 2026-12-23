# slider

滑动选择器。

## 能力信息

- 原生标签：`<slider>`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/slider

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `min` | number | 否 | 0 | 1.0.0 | 最小值 |
| `max` | number | 否 | 100 | 1.0.0 | 最大值 |
| `step` | number | 否 | 1 | 1.0.0 | 步长，取值必须大于 0，并且可被（max-min）整除。 |
| `disabled` | boolean | 否 | false | 1.0.0 | 是否禁用 |
| `value` | number | 否 | 0 | 1.0.0 | 当前取值 |
| `color` | unknown | 否 | #e8e8e8 | 1.0.0 | 背景条的颜色（请使用 background-color） |
| `selected-color` | unknown | 否 | #f85959 | 1.0.0 | 已选择的颜色（请使用 active-color） |
| `active-color` | unknown | 否 | #f85959 | 1.0.0 | 已选择的颜色 |
| `background-color` | unknown | 否 | #e8e8e8 | 1.0.0 | 背景条的颜色 |
| `block-size` | number | 否 | 28 | 1.0.0 | 滑块的大小，取值范围为 12 ~ 28。 |
| `block-color` | unknown | 否 | #ffffff | 1.0.0 | 滑块的颜色 |
| `show-value` | boolean | 否 | false | 1.0.0 | 是否显示当前 value |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindchange` | function/event | 否 | 无 | 1.0.0 | 完成一次拖动后触发的事件，event.detail = {value: value}。 |
| `bindchanging` | function/event | 否 | 无 | 1.0.0 | 拖动过程中触发的事件，event.detail = {value: value}。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Slider } from '@tarojs/components'

const handleEvent = (event: { detail?: unknown }) => {
  console.log('slider event', event.detail)
}

export default function SliderDemo() {
  return <Slider min={0} max={100} value={50} onChange={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
