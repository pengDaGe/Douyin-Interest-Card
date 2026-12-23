# view

视图容器，相当于 html 中的 div 。

## 能力信息

- 原生标签：`<view>`
- 能力分类：`view-container`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/view-container/view

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `hover-class` | string | 否 | none | 1.0.0 | 指定按下去的样式类。当 hover-class=none 时，没有点击态效果。 |
| `hover-stop-propagation` | boolean | 否 | false | 1.0.0 | 指定是否阻止本节点的祖先节点出现点击态。 |
| `hover-start-time` | number | 否 | 50 | 1.0.0 | 按住后多久出现点击态，单位毫秒。 |
| `hover-stay-time` | number | 否 | 400 | 1.0.0 | 手指松开后点击态保留时间，单位毫秒。 |

## 事件

无。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Text, View } from '@tarojs/components';

export default function ViewLayoutDemo() {
  return (
    <View className='page-section'>
      <Text>flex-direction: row 横向布局</Text>
      <View className='flex-wrapper' style={{ flexDirection: 'row' }}>
        <View hoverClass='hover-item' className='flex-item'>A</View>
        <View hoverClass='hover-item' className='flex-item'>B</View>
        <View hoverClass='hover-item' className='flex-item'>C</View>
      </View>
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
