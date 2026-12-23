# radio-group

单项选择器，内部由多个 radio 组成。

## 能力信息

- Taro 组件：`RadioGroup`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/radio-group

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `RadioGroup`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `name` | string | 否 | 无 | 1.0.0 | 用于 form 组件，在表单提交事件中作为提交数据的 key 值。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onChange` | function/event | 否 | 无 | 1.0.0 | radio-group 中的选中项发生变化时触发 change 事件。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Label, Radio, RadioGroup, Text } from '@tarojs/components';

const options = [
  { value: 'latest', label: '最新' },
  { value: 'popular', label: '热门' },
];

export default function RadioGroupDemo() {
  return (
    <RadioGroup
      name='sort'
      onChange={(event) => console.log('radio-group change', event.detail)}
    >
      {options.map((option) => (
        <Label key={option.value}>
          <Radio value={option.value} color='#FE2C55' />
          <Text>{option.label}</Text>
        </Label>
      ))}
    </RadioGroup>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
