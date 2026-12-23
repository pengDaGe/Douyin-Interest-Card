# tt.switchTab

跳转到 tabBar 页面,并关闭其他所有非 tabBar 页面,目标 tabBar 页面需要在 app.json 中定义。

## 能力信息

- 调用入口：`tt.switchTab`
- 调用形式：异步
- 能力分类：`navigation`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/navigation/tt-switch-tab

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `url` | string | 是 | - | 1.0.0 | 目标 tabBar 页面的路径（在 app.json 的 tabBar 字段中定义的页面），路径后不能带参数 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

无。

### `fail`

调用失败时的回调函数

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 102199 | params url is requiredurl is invalidparams.url should be string, but got undefinedparams.url should be string, but got ${url}url is invalid | 没传 url 参数没传 path，page 实例构造失败3-5. url 不合法 | - |
| 102104 | The plugin page not found | 插件的 config 里是否包含 page | - |
| 102110 | The app launch page error | 首次路由页面错误 | - |
| 102107 | invalid plugin loader | 插件 id 为空 | - |
| 102108 | plugin decode failed | 插件信息解码失败 | - |
| 102109 | {task/common}, has been released | 插件配置读取中退出小程序，小概率事件 | - |
| 102102 | The target page is not tab | path 非 tab 页面或者 config 里无 path | - |
| 102103 | Full screen player exists | 播放器全屏时调用 | - |
| 102105 | url ${url} is not in app.json | Appjson 中不存在该页面 | - |
| 102106 | this page has been blocked | 页面因为违规被封禁 | - |
| 102101 | top view is null | 当前不存在页面 | - |
| 102199 | params.url should be string, but got undefinedparams.url should be string, but got ${url}url is invalid | url 不合法 | - |

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  url: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  switchTab: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSwitchTab(options: CapabilityOptions) {
  const result = taroRuntime.switchTab({
    ...options,
    success: (value) => {
      console.log('tt.switchTab success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.switchTab fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.switchTab return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
