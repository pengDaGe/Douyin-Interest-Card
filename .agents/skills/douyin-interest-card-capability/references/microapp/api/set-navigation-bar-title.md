# tt.setNavigationBarTitle

设置导航栏标题。相关设计规范请参考 导航栏 Navigation Bar 。

## 能力信息

- 调用入口：`tt.setNavigationBarTitle`
- 调用形式：异步
- 能力分类：`interface/navigation-bar`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/navigation-bar/tt-set-navigation-bar-title

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `title` | string | 是 | - | 1.0.0 | 标题内容 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "setNavigationBarTitle:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "setNavigationBarTitle:fail " + 详细错误 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 113799 | setNavigationBarTitle:fail params.title should be string | 参数错误 | 检查参数 |
| 113702 | setNavigationBarTitle:fail Can't get current render | 未知错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 113701 | setNavigationBarTitle:fail Can only be executed in app environment. | 调用时机异常 | 小程序退出后的异步调用异常 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-set-navigation-bar-title&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  title: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  setNavigationBarTitle: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetNavigationBarTitle(options: CapabilityOptions) {
  const result = taroRuntime.setNavigationBarTitle({
    ...options,
    success: (value) => {
      console.log('tt.setNavigationBarTitle success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.setNavigationBarTitle fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.setNavigationBarTitle return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
