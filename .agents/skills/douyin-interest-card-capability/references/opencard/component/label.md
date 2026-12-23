# label

用于改进表单组件的可用性。可使用 for 属性找到对应组件的 id，或者将组件放在该标签下。当点击时，就会触发对应的组件。for 优先级高于内部组件，内部有多个组件的时候默认触发第一个组件。

## 能力信息

- Taro 组件：`Label`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/label

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Label`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `for` | string | 否 | 无 | 1.0.0 | 绑定控件的 id |

## OpenCard 可用事件

无组件专属项。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Input, Label, View } from '@tarojs/components';

export default function LabelDemo() {
  return (
    <View>
      <Label for='nickname'>昵称</Label>
      <Input id='nickname' name='nickname' placeholder='输入昵称' />
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
