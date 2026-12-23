# tt.setTabBarStyle

动态设置 tabBar 的整体样式。底部标签栏位于小程序底部，方便用户在不同功能模块之间进行快速切换。为保证可用性，底部导航栏承载 2-5 个功能，如果超出 5 个功能项，请酌情移入页面或菜单内。

## 能力信息

- 调用入口：`tt.setTabBarStyle`
- 调用形式：异步
- 能力分类：`interface/tab-bar`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/tab-bar/tt-set-tab-bar-style

## 使用前检查

- 使用限制：为保证可用性，底部导航栏承载 2-5 个功能，如果超出 5 个功能项，请酌情移入页面或菜单内；

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `color` | string | 否 | - | 1.44.0 | 文字默认颜色，6 位 HexColor 例如#ff3377 |
| `selectedColor` | string | 否 | - | 1.44.0 | 文字选中时的颜色，6 位 HexColor 例如#ff3377 |
| `backgroundColor` | string | 否 | - | 1.44.0 | 背景颜色 |
| `borderStyle` | string | 否 | - | 1.44.0 | 上边框的颜色， 仅支持 black \| white |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.44.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "setTabBarStyle:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.44.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.44.0 | "setTabBarStyle:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 119301 | setTabBarStyle:fail The current app does not contain a tabbar | 当前小程序没有tabbar | 请确定当前小程序是否有 |
| 119391 | setTabBarStyle:fail internal error | 未知错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/index?view=tabbar-set-style&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  color?: string
  selectedColor?: string
  backgroundColor?: string
  borderStyle?: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  setTabBarStyle: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetTabBarStyle(options: CapabilityOptions) {
  const result = taroRuntime.setTabBarStyle({
    ...options,
    success: (value) => {
      console.log('tt.setTabBarStyle success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.setTabBarStyle fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.setTabBarStyle return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
