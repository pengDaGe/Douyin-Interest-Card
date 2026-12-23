# tt.hideTabBar

效果: 隐藏 tabBar。

## 能力信息

- 调用入口：`tt.hideTabBar`
- 调用形式：异步
- 能力分类：`interface/tab-bar`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/tab-bar/tt-hide-tab-bar

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `animation` | boolean | 否 | - | 1.44.0 | 默认为 false |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.44.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "hideTabBar:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.44.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "hideTabBar:fail" + 错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 119101 | hideTabBar:fail The current app does not contain a tabbar | 当前小程序没有tabbar | 请确定当前小程序是否有 |
| 119191 | hideTabBar:fail internal error | 未知错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.44&entry=pages/API/index?view=hide-tabbar&codes_select=js,ttml,ttss&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Finterface%2Ftab-bar%2Ftt-hide-tab-bar)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  animation?: boolean
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  hideTabBar: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callHideTabBar(options: CapabilityOptions) {
  const result = taroRuntime.hideTabBar({
    ...options,
    success: (value) => {
      console.log('tt.hideTabBar success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.hideTabBar fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.hideTabBar return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
