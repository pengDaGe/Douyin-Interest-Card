# tt.reportAnalytics

自定义分析数据上报接口，调用后，会将数据上报到小程序开发者平台，开发者可以在小程序开发者平台中查看上报数据。使用前，需要在小程序管理后台事件中新建事件，配置好事件名与字段。

## 能力信息

- 调用入口：`tt.reportAnalytics`
- 调用形式：同步
- 能力分类：`open-interface/data-analysis`
- 最低基础库：`1.8.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/data-analysis/tt-report-analytics

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `event` | string | 是 | - | 1.8.0 | 事件名，注意不能超过 110 字符 |
| `data` | object | 是 | - | 1.8.0 | 上报的数据 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 115799 | reportAnalytics:fail the value of data[xxx] exceeded the maximum number of bytes: 1024. | 参数超长 | 入参达到大小上限 |
| 115799 | eventName exceeded the maximum length: 110. | 参数超长 | 入参达到大小上限 |
| 115799 | data exceeded the maximum number of fields: 256. | 参数超长 | 入参达到大小上限 |
| 115799 | ${key} exceeded the maximum number of bytes: 128. | 参数超长 | 入参达到大小上限 |
| 115799 | the key first char can not be _. | data参数字段不能以"_"开头 | - |
| 115792 | reportAnalytics:fail native exception xxx | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.134&entry=pages/API/tt-report-analytics&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  event: string
  data: Record<string, unknown>
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  reportAnalytics: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callReportAnalytics(options: CapabilityOptions) {
  const result = taroRuntime.reportAnalytics({
    ...options,
  })
  console.log('tt.reportAnalytics return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
