# rich-text

富文本。

## 能力信息

- 原生标签：`<rich-text>`
- 能力分类：`basic-content`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/basic-content/rich-text

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `nodes` | unknown | 否 | [ ] | 1.0.0 | 节点列表 / HTML String |
| `space` | string | 否 | - | 2.52.0 | 显示连续空格。有效值： ensp： 中文字符空格一半大小。<br>emsp：中文字符空格大小。<br>nbsp：根据字体设置的空格大小。 |

## 事件

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 150503 | no matching start tag found for " " | HTML 关闭标签未匹配到 | 开发者自查 HTML格式 |
| 150501 | html parse error xxx | HTML 字符串解析错误 | 开发者自查 HTML 格式 |
| 150502 | invalid attr, it should be a string, but got null | HTML 标签属性错误 | 开发者自查 HTML 格式 |

## Taro 代码示例

```tsx
import { RichText } from '@tarojs/components'

export default function RichTextDemo() {
  return <RichText nodes='<p>富文本内容</p>' />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
