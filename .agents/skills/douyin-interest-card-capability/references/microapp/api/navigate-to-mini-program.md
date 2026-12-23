# tt.navigateToMiniProgram

跳转到另一个小程序。

## 能力信息

- 调用入口：`tt.navigateToMiniProgram`
- 调用形式：异步
- 能力分类：`open-interface/mini-app-forward`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/mini-app-forward/tt-navigate-to-mini-program

## 使用前检查

- 使用限制：该方法需要预先在 app.json 中配置 navigateToMiniProgramAppIdList 属性。每个小程序可跳转的其他小程序数量限制为不超过 10 个

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `path` | string | 否 | - | 1.15.0 | 要跳转的小程序页面路径（不传则默认打开首页），允许携带 query 参数，格式详见示例 |
| `extraData` | object | 否 | - | 1.15.0 | 需要传递给目标小程序的数据，目标小程序可在 App.onLaunch ， App.onShow ， tt.getLaunchOptionsSync 中获取到这份数据。如果跳转的是小游戏，可以在 tt.onShow ， tt.getLaunchOptionsSync 中可以获取到这份数据数据 |
| `envVersion` | enum | 否 | current | 1.15.0 | 要打开的小程序版本。合法的值有 current--线上版；latest--测试版。仅在当前小程序为开发版或测试版时此参数有效。如果当前小程序是正式版，则打开的小程序必定是正式版 |
| `appId` | string | 是 | - | 1.15.0 | 要跳转的小程序 id |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "navigateToMiniProgram:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "navigateToMiniProgram:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 113595 | navigateToMiniProgram:fail cancel | 用户取消 | 用户取消，不需要特殊处理 |
| 113502 | navigateToMiniProgram:fail appId xxx is not in navigateToMiniProgramAppIdList | 小程序不在列表里 | 检查navigateToMiniProgramAppIdList |
| 113591 | avigateToMiniProgram:fail Internal error xxx | 内部错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 113501 | navigateToMiniProgram:fail can not jump to self | 不能跳转到当前小程序 | 不能跳转到当前小程序 |
| 113599 | navigateToMiniProgram:fail params.xxx should be xxx, but got xxx | 入参无效 | 检查入参 |
| 113583 | navigateToMiniProgram:fail platform auth deny | 开发者错误,没有申请appid的权限 | 请查看能力对应文档，申请对应的能力白名单 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.123&entry=pages/API/tt-navigate-to-mini-program&codes_select=ttml,ttss,js&sdk_version=1.0.0.169)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  path?: string
  extraData?: Record<string, unknown>
  envVersion?: "current" | "latest"
  appId: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  navigateToMiniProgram: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callNavigateToMiniProgram(options: CapabilityOptions) {
  const result = taroRuntime.navigateToMiniProgram({
    ...options,
    success: (value) => {
      console.log('tt.navigateToMiniProgram success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.navigateToMiniProgram fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.navigateToMiniProgram return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
