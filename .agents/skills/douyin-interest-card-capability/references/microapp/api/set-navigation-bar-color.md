# tt.setNavigationBarColor

设置导航栏颜色。

## 能力信息

- 调用入口：`tt.setNavigationBarColor`
- 调用形式：异步
- 能力分类：`interface/navigation-bar`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/navigation-bar/tt-set-navigation-bar-color

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `duration` | number | 否 | 0 | 2.32.0 | 动画变化时间，单位 ms |
| `timingFunc` | enum | 否 | linear | 2.32.0 | 动画变化方式 |
| `frontColor` | string | 是 | - | 1.4.0 | 前景颜色值，包括按钮、标题、状态栏的颜色，只能取 #ffffff 和 #000000 |
| `backgroundColor` | string | 是 | - | 1.4.0 | 背景颜色值，有效值为十六进制颜色 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.4.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.4.0 | "setNavigationBarColor:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.4.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.4.0 | "setNavigationBarColor:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 113899 | setNavigationBarColor:fail params.backgroundColor should be string,setNavigationBarColor:fail params.frontColor should be string,setNavigationBarColor:fail backgroundColor should pass valid color String,setNavigationBarColor:fail frontColor should pass #ffffff or #000000 string | 参数错误 | 检查参数 |
| 113891 | setNavigationBarColor:fail Internal error: Can not find current page controller,setNavigationBarColor:fail Internal error: Can't get current render | 未知错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-set-navigation-bar-color&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  duration?: number
  timingFunc?: "linear" | "easeIn" | "easeOut" | "easeInOut"
  frontColor: string
  backgroundColor: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  setNavigationBarColor: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetNavigationBarColor(options: CapabilityOptions) {
  const result = taroRuntime.setNavigationBarColor({
    ...options,
    success: (value) => {
      console.log('tt.setNavigationBarColor success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.setNavigationBarColor fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.setNavigationBarColor return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
