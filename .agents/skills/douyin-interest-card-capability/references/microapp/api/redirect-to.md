# tt.redirectTo

关闭当前页面,跳转到应用内的某个页面,不能跳转到 tabBar 页面。

## 能力信息

- 调用入口：`tt.redirectTo`
- 调用形式：异步
- 能力分类：`navigation`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/navigation/tt-redirect-to

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `query` | object | 否 | - | 3.7.0 | 跳转时需要传递的 query 参数，query 对象中的 key、value 最终会被拼接到 url 中，如 "key1=value1&key2=value2"。请注意，如果 query 对象中的 key 和 url 中的 key 重复将被忽略。 |
| `url` | string | 是 | - | 1.0.0 | 需要跳转的应用内非 tabBar 的页面的路径，路径后可以带参数，参数与路径之间使用 ? 分隔，参数键与参数值用 = 相连，不同参数用 & 分隔，如 "path?key=value&key2=value2" |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "redirectTo:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "redirectTo:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 102099 | params url is requiredurl is invalidparams.url should be string, but got undefinedparams.url should be string, but got ${url}url is invalid | 没传 url 参数没传 path，page 实例构造失败3-5. url 不合法 | - |
| 102004 | The plugin page not found | 插件的 config 里是否包含 page | - |
| 102010 | The app launch page error | 首次路由页面错误 | - |
| 102007 | invalid plugin loader | 插件 id 为空 | - |
| 102008 | plugin decode failed | 插件信息解码失败 | - |
| 102009 | {task/common}, has been released | 插件配置读取中退出小程序，小概率事件 | - |
| 102002 | Can only jump to non-tab pages | 只能跳转到非 tab 页面 | - |
| 102003 | Full screen player exists | 播放器全屏时调用 | - |
| 102006 | this page has been blocked | 页面因为违规被封禁 | - |
| 102005 | url ${url} is not in app.json | Appjson 中不存在该页面 | - |
| 102001 | top view is null | 当前不存在页面 | - |
| 102099 | params.url should be string, but got undefinedparams.url should be string, but got ${url}url is invalid | url 不合法 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/tt-redirect-to)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  query?: Record<string, unknown>
  url: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  redirectTo: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callRedirectTo(options: CapabilityOptions) {
  const result = taroRuntime.redirectTo({
    ...options,
    success: (value) => {
      console.log('tt.redirectTo success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.redirectTo fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.redirectTo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
