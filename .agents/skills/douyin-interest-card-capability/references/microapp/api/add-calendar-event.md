# tt.addCalendarEvent

提供开发者对当前用户的手机设备进行日历写入动作。

## 能力信息

- 调用入口：`tt.addCalendarEvent`
- 调用形式：异步
- 能力分类：`open-capacity`
- 最低基础库：`2.93.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-add-calendar-event

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `description` | string | 否 | '' | 2.93.0 | 事件说明 |
| `location` | string | 否 | '' | 2.93.0 | 事件位置 |
| `endTime` | number | 否 | - | 2.93.0 | 结束时间的 unix 时间戳（1970年1月1日开始所经过的时间），距离开始时间30天内 |
| `alarm` | boolean | 否 | FALSE | 2.93.0 | 是否设置提醒 |
| `repeatInterval` | string | 否 | - | 2.93.0 | '' |
| `repeatStep` | number | 否 | - | 2.93.0 | '' |
| `repeatEndTime` | number | 否 | - | 2.93.0 | '' |
| `alarmOffset` | number | 否 | 0 | 2.93.0 | 提醒提前量（单位：分钟） |
| `title` | string | 是 | - | 2.93.0 | 日历事件标题 |
| `startTime` | number | 是 | - | 2.93.0 | 开始时间的 unix 时间戳（1970年1月1日开始所经过的时间），需要距离添加当日180天内 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.93.0 | res |
| `res.errMsg` | string | 未标注 | - | 2.93.0 | 跳转成功信息，恒为'addCalendarEvent:ok' |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.93.0 | res |
| `res.errMsg` | string | 未标注 | - | 2.93.0 | 跳转失败信息，以'addCalendarEvent:fail'开头 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/iJ84DvVb)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  description?: string
  location?: string
  endTime?: number
  alarm?: boolean
  repeatInterval?: string
  repeatStep?: number
  repeatEndTime?: number
  alarmOffset?: number
  title: string
  startTime: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  addCalendarEvent: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callAddCalendarEvent(options: CapabilityOptions) {
  const result = taroRuntime.addCalendarEvent({
    ...options,
    success: (value) => {
      console.log('tt.addCalendarEvent success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.addCalendarEvent fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.addCalendarEvent return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
