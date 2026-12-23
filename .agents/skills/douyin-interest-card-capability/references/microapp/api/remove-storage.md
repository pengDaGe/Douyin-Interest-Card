# tt.removeStorage

从本地缓存数据中删除 key 对应的值。

## 能力信息

- 调用入口：`tt.removeStorage`
- 调用形式：异步
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-remove-storage

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `key` | string | 是 | - | 1.0.0 | 键名 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "removeStorage:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "removeStorage:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 117999 | removeStorage:fail params.key should be string,removeStorage:fail the length of params.key should be greater than or equal to 1 | 参数校验未通过 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-remove-storage&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  key: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  removeStorage: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callRemoveStorage(options: CapabilityOptions) {
  const result = taroRuntime.removeStorage({
    ...options,
    success: (value) => {
      console.log('tt.removeStorage success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.removeStorage fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.removeStorage return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
