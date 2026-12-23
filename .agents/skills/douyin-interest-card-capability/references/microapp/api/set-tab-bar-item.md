# tt.setTabBarItem

动态设置 tabBar 某一项的内容。

## 能力信息

- 调用入口：`tt.setTabBarItem`
- 调用形式：异步
- 能力分类：`interface/tab-bar`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/tab-bar/tt-set-tab-bar-item

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `text` | string | 否 | - | 1.44.0 | Tab 上的文字 |
| `iconPath` | string | 否 | - | 1.44.0 | 图片路径，仅支持包内路径 |
| `selectedIconPath` | string | 否 | - | 1.44.0 | 选中时的图片路径，仅支持包内路径 |
| `index` | number | 是 | - | 1.44.0 | tabBar 的哪一项，从左边算起，左起第一个为 0 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.44.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "setTabBarItem:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.44.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "setTabBarItem:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 119201 | setTabBarItem:fail The current app does not contain a tabbar | 当前小程序没有tabbar | 请确定当前小程序是否有 |
| 119203 | setTabBarItem:fail iconPath not found: %s | 找不到iconPath对应的图片 | 请确定iconPath对应的图片存在。iconPath需要是包内路径 |
| 119202 | setTabBarItem:fail Tab item index out of bounds | 参数index不在tab数量范围内 | 请确保参数index在tab数量范围内 |
| 119291 | setTabBarItem:fail internal error | 未知错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 119204 | setTabBarItem:fail selectedIconPath not found: "data:image/png;base64 | 找不到selectedIconPath对应的图片 | 请确定iconPath对应的图片存在。iconPath需要是包内路径 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/index?view=tabbar-set-item&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  text?: string
  iconPath?: string
  selectedIconPath?: string
  index: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  setTabBarItem: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetTabBarItem(options: CapabilityOptions) {
  const result = taroRuntime.setTabBarItem({
    ...options,
    success: (value) => {
      console.log('tt.setTabBarItem success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.setTabBarItem fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.setTabBarItem return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
