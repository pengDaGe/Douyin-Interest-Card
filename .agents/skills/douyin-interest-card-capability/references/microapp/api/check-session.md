# tt.checkSession

用户的登录态具有时效性，随着用户未使用小程序的时间增加，用户的登录态越容易失效；反之，则用户登录态可持续保持有效。使用该 API 可检查用户当前的 session 状态是否有效，登录态过期后开发者可以再调用 tt.login 获取新的用户登录态。

## 能力信息

- 调用入口：`tt.checkSession`
- 调用形式：异步
- 能力分类：`open-interface/log-in`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/log-in/tt-check-session

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "checkSession:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "checkSession:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 113101 | checkSession:fail session is empty | session为空 | 无需处理 |
| 113102 | checkSession:fail session is expired | session过期 | 无需处理 |
| 113191 | checkSession:fail Internal error: get platformSessionExpiredTime fa | 获取session失败 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 113184 | checkSession:fail unregistered API | 开发者错误，调用了不支持的API，应该使用caniuse判断 | 请在调用该方法前使用 tt.canIUse 判断该方法是否可用 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/tt-check-session&codes_select=ttml,ttss,js&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Fopen-interface%2Flog-in%2Ftt-check-session%2F)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  checkSession: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCheckSession(options: CapabilityOptions) {
  const result = taroRuntime.checkSession({
    ...options,
    success: (value) => {
      console.log('tt.checkSession success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.checkSession fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.checkSession return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
