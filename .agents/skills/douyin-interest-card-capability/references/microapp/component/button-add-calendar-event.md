# button-addCalendarEvent

通过 Button 将事件写入用户的系统日历。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="addCalendarEvent"`
- 能力分类：`open-capacity`
- 最低基础库：`2.93.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-add-calendar-event

## 使用前检查

- 前置条件：需要在小程序控制台申请添加日历能力。
- 使用限制：startTime 需在添加当日 180 天内；endTime 距 startTime 不超过 30 天，时间戳精度为分钟。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | addCalendarEvent | 2.93.0 | 固定为 addCalendarEvent。 |
| `dataCalendarOptions` | CalendarOptions | 是 | - | 2.93.0 | 日历事件参数，包含 title、startTime，可选 endTime、description、location、alarm、alarmOffset。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onAddCalendarEvent` | function/event | 否 | - | 2.93.0 | 写入日历结果事件；event.detail 包含 errMsg 和 errNo，errNo 为 0 时成功。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 10200 | addCalendarEvent:fail auth deny / system auth deny | 用户未授权小程序或系统日历权限。 | 提示用户完成小程序和系统日历授权。 |
| 21101 | addCalendarEvent:fail create calendar account fail | 创建日历账户失败。 | 检查系统日历账户后重试。 |
| 21102 | addCalendarEvent:fail second pop-up window authorization failed | 用户拒绝二次确认弹窗授权。 | 向用户说明用途后由用户重新触发。 |
| 21104 | addCalendarEvent:fail add event fail | 添加日历事件失败。 | 检查事件参数和系统日历状态后重试。 |

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type OpenTypeEvent = { detail?: { errMsg?: string; errNo?: number } }

export default function AddCalendarEventButton() {
  const startTime = Math.floor(Date.now() / 1000) + 3600
  const calendarOptions = {
    title: '事件标题',
    startTime,
    endTime: startTime + 3600,
    description: '事件说明',
    alarm: true,
    alarmOffset: 5,
  }

  const handleResult = (event: OpenTypeEvent) => {
    if (event.detail?.errNo) {
      console.error('写入系统日历失败', event.detail)
      return
    }
    console.log('写入系统日历成功', event.detail)
  }

  return (
    <Button
      openType='addCalendarEvent'
      dataCalendarOptions={calendarOptions}
      onAddCalendarEvent={handleResult}
    >
      写入系统日历
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
