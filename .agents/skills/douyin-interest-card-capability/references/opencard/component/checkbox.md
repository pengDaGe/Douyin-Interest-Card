# checkbox

多选项目。

## 能力信息

- Taro 组件：`Checkbox`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/checkbox

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Checkbox`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `value` | string | 否 | 无 | 1.0.0 | checkbox 标识，选中时触发 checkbox-group 的 change 事件，并携带 checkbox 的 value。 |
| `disabled` | boolean | 否 | false | 1.0.0 | 是否禁用。 |
| `checked` | boolean | 否 | false | 1.0.0 | 当前是否选中，可用来设置默认选中。 |
| `color` | unknown | 否 | 无 | 1.0.0 | checkbox 的颜色，同 CSS 的 color 。 |

## OpenCard 可用事件

无组件专属项。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Checkbox, Label, Text } from '@tarojs/components';

export default function CheckboxDemo() {
  return (
    <Label>
      <Checkbox value='followed' checked color='#FE2C55' />
      <Text>只看已关注</Text>
    </Label>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
