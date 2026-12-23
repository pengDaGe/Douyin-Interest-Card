# member-button

member-button

## 能力信息

- 原生标签：`<member-button>`
- 能力分类：`industry/e-commerce`
- 最低基础库：`2.52.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/industry/e-commerce/member-button

## 属性

无。

## 事件

无。

## 错误码

无元数据。

## Taro 代码示例

```tsx
import type { ElementType } from 'react'
const MemberButton = "member-button" as unknown as ElementType<Record<string, unknown>>

export default function MemberButtonDemo() {
  return <MemberButton />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
