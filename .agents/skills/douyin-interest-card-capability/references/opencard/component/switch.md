# switch

开关选择器。

## 能力信息

- Taro 组件：`Switch`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/switch

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Switch`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `checked` | boolean | 否 | false | 1.0.0 | 是否选中 |
| `disabled` | boolean | 否 | false | 1.0.0 | 是否禁用 |
| `type` | enum | 否 | switch | 1.0.0 | 样式，详见 type 的合法值 。 |
| `color` | unknown | 否 | #f85959 | 1.0.0 | switch 的颜色，同 CSS 的 color。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onChange` | function/event | 否 | 无 | 1.0.0 | checked 改变时触发该事件，event.detail={value:checked}。 |

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Switch, Text, View } from '@tarojs/components';
import { useState } from 'react';

export default function SwitchDemo() {
  const [enabled, setEnabled] = useState(true);

  return (
    <View>
      <Switch
        checked={enabled}
        color='#FE2C55'
        onChange={(event) => {
          setEnabled(event.detail.value);
          console.log('switch change', event.detail);
        }}
      />
      <Text>{enabled ? '已开启' : '已关闭'}</Text>
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
