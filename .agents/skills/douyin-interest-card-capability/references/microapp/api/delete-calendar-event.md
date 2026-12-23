# tt.deleteCalendarEvent

删除通过 button组件写入系统日历 能力添加的日历。

## 能力信息

- 调用入口：`tt.deleteCalendarEvent`
- 调用形式：异步
- 能力分类：`device/calendar`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/calendar/tt-delete-calendar-event

## 使用前检查

- 使用限制：该能力需申请权限使用，满足申请条件后，开发者登录 控制台 ，在小程序应用中筛选“ 能力-页面及信息-用户能力 ”，同时申请 添加日历/查询日历/删除日历 能力，能力使用规范详情查看 日历能力开通及使用规范 ；申请条件如下：
服务类目

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `endTime` | number | 否 | - | 2.72.0 | 结束时间的 unix 时间戳（1970年1月1日开始所经过的时间） |
| `title` | string | 是 | - | 2.72.0 | 日历事件标题 |
| `startTime` | number | 是 | - | 2.72.0 | 开始时间的 unix 时间戳（1970年1月1日开始所经过的时间） |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.72.0 | res |
| `res.errMsg` | string | 未标注 | - | 2.72.0 | "deleteCalendarEvent:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.72.0 | res |
| `res.errMsg` | string | 未标注 | - | 2.72.0 | "deleteCalendarEvent:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 162801 | have no target event | 没找到对应的事件 | - |
| 162883 | invalid scope | 权限配置不正确 | - |
| 162883 | platform auth deny | 在小程序平台上不具备相应权 | - |
| 162899 | param title/startTime/endTime is required | 参数错误 | 请根据错误信息修改参数类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/device/calendar/tt-delete-calendar-event)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  endTime?: number
  title: string
  startTime: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  deleteCalendarEvent: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callDeleteCalendarEvent(options: CapabilityOptions) {
  const result = taroRuntime.deleteCalendarEvent({
    ...options,
    success: (value) => {
      console.log('tt.deleteCalendarEvent success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.deleteCalendarEvent fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.deleteCalendarEvent return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
