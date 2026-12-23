# slider

滑动选择器。

## 能力信息

- Taro 组件：`Slider`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/slider

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Slider`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- `Slider` 用于明确的数值选择；拖拽布局、跟手动画和滚动模拟使用对应业务状态或组件能力实现。
- 传入受控 `value` 时，在 `onChanging` 或 `onChange` 中同步更新状态，保持业务值与滑块位置一致。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `min` | number | 否 | 0 | 1.0.0 | 最小值 |
| `max` | number | 否 | 100 | 1.0.0 | 最大值 |
| `step` | number | 否 | 1 | 1.0.0 | 步长，取值必须大于 0，并且可被（max-min）整除。 |
| `disabled` | boolean | 否 | false | 1.0.0 | 是否禁用 |
| `value` | number | 否 | 0 | 1.0.0 | 当前取值 |
| `color` | unknown | 否 | #e8e8e8 | 1.0.0 | 背景条的颜色（请使用 background-color） |
| `selectedColor` | unknown | 否 | #f85959 | 1.0.0 | 已选择的颜色（请使用 active-color） |
| `activeColor` | unknown | 否 | #f85959 | 1.0.0 | 已选择的颜色 |
| `backgroundColor` | unknown | 否 | #e8e8e8 | 1.0.0 | 背景条的颜色 |
| `blockSize` | number | 否 | 28 | 1.0.0 | 滑块的大小，取值范围为 12 ~ 28。 |
| `blockColor` | unknown | 否 | #ffffff | 1.0.0 | 滑块的颜色 |
| `showValue` | boolean | 否 | false | 1.0.0 | 是否显示当前 value |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onChange` | function/event | 否 | 无 | 1.0.0 | 完成一次拖动后触发的事件，event.detail = {value: value}。 |
| `onChanging` | function/event | 否 | 无 | 1.0.0 | 拖动过程中触发的事件，event.detail = {value: value}。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Slider, Text, View } from '@tarojs/components';
import { useState } from 'react';

export default function SliderDemo() {
  const [value, setValue] = useState(40);

  return (
    <View>
      <Slider
        min={0}
        max={100}
        step={5}
        value={value}
        showValue
        activeColor='#FE2C55'
        backgroundColor='#E5E5E5'
        onChanging={(event) => setValue(event.detail.value)}
        onChange={(event) => console.log('slider change', event.detail)}
      />
      <Text>{value}</Text>
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
