# tt.startCompass

开始监听罗盘数据。罗盘数据会在用户手机发生“朝向变化/加速前进&后退/摇一摇”等手势时触发变化。

## 能力信息

- 调用入口：`tt.startCompass`
- 调用形式：异步
- 能力分类：`device/compass`
- 最低基础库：`1.2.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/compass/tt-start-compass

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.2.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.2.0 | "startCompass:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.2.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.2.0 | "startCompass:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 104401 | sensor disable | 传感器不可用 | - |
| 104479 | api scope is not declared in the privacy agreement | 没有在隐私协议声明里声明使用地理位置信息 | 请检查隐私协议配置是否正确 |
| 104480 | privacy permission is not authorized | 隐私协议授权拒绝 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.157&codes_select=js,ttml,ttss&entry=pages/API/tt-start-compass)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  startCompass: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callStartCompass(options: CapabilityOptions) {
  const result = taroRuntime.startCompass({
    ...options,
    success: (value) => {
      console.log('tt.startCompass success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.startCompass fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.startCompass return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
