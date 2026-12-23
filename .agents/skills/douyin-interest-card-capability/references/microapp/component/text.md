# text

文本组件。

## 能力信息

- 原生标签：`<text>`
- 能力分类：`basic-content`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/basic-content/text

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `selectable` | boolean | 否 | false | 1.0.0 | 是否可以选中文字。 |
| `space` | enum | 否 | - | 1.0.0 | 是否显示连续的空格，可以取值ensp emsp nbsp，详见 space 的合法值。 |
| `decode` | boolean | 否 | false | 1.0.0 | 是否转义。 |

## 事件

无。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import { Text } from '@tarojs/components'

export default function TextDemo() {
  return <Text>能力示例</Text>
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
