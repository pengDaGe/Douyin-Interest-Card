# rtc-room

RTC房间组件（能够双向交互）

## 能力信息

- 原生标签：`<rtc-room>`
- 能力分类：`media-component`
- 最低基础库：`2.42.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/media-component/rtc-room

## 属性

无。

## 事件

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 150699 | params is invalid | 参数非法 | - |
| 150689 | rtc-room is not available | Android 可以使用 rtc 组件，iOS 系统小于等于 10 情况下，rtc 组件无法使用，触发 error 提示给开发者 | - |

## Taro 代码示例

```tsx
import type { ElementType } from 'react'
const RtcRoom = "rtc-room" as unknown as ElementType<Record<string, unknown>>

type DemoProps = { userId: string }

const handleEvent = (event: { detail?: unknown }) => {
  console.log('rtc-room event', event.detail)
}

export default function RtcRoomDemo({ userId }: DemoProps) {
  return <RtcRoom userId={userId} onError={handleEvent} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
