# tt.getRandomValues

获取安全学密码随机数。

## 能力信息

- 调用入口：`tt.getRandomValues`
- 调用形式：异步
- 能力分类：`device/crypto`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/device/crypto/tt-get-random-valus

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `length` | number | 是 | - | 2.87.0 | 生成随机数的字节数，最小值为1，最大值为1048576 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.87.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.87.0 | "getRandomValues:ok" |
| `res.randomValues` | ArrayBuffer | 未标注 | - | 2.87.0 | 随机数内容，长度为传入的字节数 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.87.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.87.0 | "getRandomValues:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 156801 | The value of 'length' is out of range. It must be > 0 && <= 1048576. | getRandomValues传入长度不对 | 传入正确的长度 |
| 156899 | The value of 'length' is out of range;params.length should be number | 参数错误 | 请根据错误信息修改参数类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-get-random-values)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  length: number
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getRandomValues: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetRandomValues(options: CapabilityOptions) {
  const result = taroRuntime.getRandomValues({
    ...options,
    success: (value) => {
      console.log('tt.getRandomValues success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getRandomValues fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getRandomValues return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
