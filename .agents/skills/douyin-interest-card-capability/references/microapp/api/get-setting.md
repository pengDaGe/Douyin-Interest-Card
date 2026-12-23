# tt.getSetting

获取用户已经授权过的配置。

## 能力信息

- 调用入口：`tt.getSetting`
- 调用形式：异步
- 能力分类：`open-interface/set`
- 最低基础库：`1.3.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/set/tt-get-setting

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `withSubscriptions` | boolean | 否 | false | 2.69.0 | 是否同时获取用户订阅消息的订阅状态，默认不获取。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  withSubscriptions?: boolean
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getSetting: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetSetting(options: CapabilityOptions) {
  const result = taroRuntime.getSetting({
    ...options,
  })
  console.log('tt.getSetting return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
