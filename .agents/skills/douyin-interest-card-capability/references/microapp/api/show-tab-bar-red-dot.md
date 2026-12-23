# tt.showTabBarRedDot

显示 tabBar 某一项的右上角的红点，可以使用底部标签栏红点给予用户提示。相关 API： tt.hideTabBarRedDot 。

## 能力信息

- 调用入口：`tt.showTabBarRedDot`
- 调用形式：异步
- 能力分类：`interface/tab-bar`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/tab-bar/tt-show-tab-bar-red-dot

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
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "showTabBarRedDot:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.44.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "showTabBarRedDot:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 118801 | showTabBarRedDot:fail The current app does not contain a tabbar | 当前小程序不包含标签栏 | - |
| 118802 | showTabBarRedDot:fail Tab item index out of bounds | index 超出tabbar数量 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/index?view=tabbar-show-red-dot&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  index: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  showTabBarRedDot: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callShowTabBarRedDot(options: CapabilityOptions) {
  const result = taroRuntime.showTabBarRedDot({
    ...options,
    success: (value) => {
      console.log('tt.showTabBarRedDot success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.showTabBarRedDot fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.showTabBarRedDot return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
