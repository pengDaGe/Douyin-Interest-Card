# tt.hideTabBarRedDot

隐藏 Tab 右上角的红点。相关 API： tt.showTabBarRedDot 。

## 能力信息

- 调用入口：`tt.hideTabBarRedDot`
- 调用形式：异步
- 能力分类：`interface/tab-bar`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/tab-bar/tt-hide-tab-bar-red-dot

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `index` | number | 是 | - | 1.44.0 | tabBar 的哪一项，从左边算起，第一个为 0 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.44.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "hideTabBarRedDot:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.44.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "hideTabBarRedDot:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 118901 | hideTabBarRedDot:fail The current app does not contain a tabbar | 当前小程序没有tabbar | 请确定当前小程序是否有 |
| 118902 | hideTabBarRedDot:fail Tab item index out of bounds | 参数index不在tab数量范围内 | 请确保参数index在tab数量范围内 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/index?view=tabbar-hide-red-dot&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  index: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  hideTabBarRedDot: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callHideTabBarRedDot(options: CapabilityOptions) {
  const result = taroRuntime.hideTabBarRedDot({
    ...options,
    success: (value) => {
      console.log('tt.hideTabBarRedDot success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.hideTabBarRedDot fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.hideTabBarRedDot return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
