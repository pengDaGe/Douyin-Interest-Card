# open-data

用于展示字节生态开放数据。

## 能力信息

- 原生标签：`<open-data>`
- 能力分类：`open-capacity`
- 最低基础库：`2.30.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/open-data

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `type` | enum | 是 | - | 2.30.0 | 开放数据类型 |
| `default-text` | string | 否 | - | 2.30.0 | 文本数据为空时的默认内容 |
| `default-avatar` | string | 否 | - | 2.30.0 | 用户头像为空时的默认图片，支持相对路径和网络图片路径 |
| `use-empty-value` | string | 否 | false | 2.30.0 | 当数据为空且未设置默认值时，是否显示官方默认值 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `binderror` | function/event | 否 | - | 2.30.0 | 出现错误时触发 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 149680 | privacy permission is not authorized | 用户没有授权隐私协议 | - |
| 149696 | invalid session | 获取平台登录 session 失败 | - |
| 149699 | xxx is empty | type 属性为空 | 设置正确的type属性 |
| 149601 | fail to load image | 头像资源加载失败 | 用户网络不佳 |

## Taro 代码示例

```tsx
import { OpenData } from '@tarojs/components'

const handleEvent = (event: { detail?: unknown }) => {
  console.log('open-data event', event.detail)
}

export default function OpenDataDemo() {
  return <OpenData type='userNickName' onError={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
