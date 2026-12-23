# tt.setStorage

以「键值对」的形式设置本地缓存数据。

## 能力信息

- 调用入口：`tt.setStorage`
- 调用形式：异步
- 能力分类：`data-caching`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/data-caching/tt-set-storage

## 使用前检查

- 使用限制：单个 key 数据最大 1M，总体容量最大 10M，超出后会回调失败。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `data` | string \| object \| number \| boolean \| null \| array | 是 | - | 1.0.0 | 键名对应的数据 |
| `key` | string | 是 | - | 1.0.0 | 键名 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "setStorage:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "setStorage:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 117799 | setStorage:fail params.key should be string,setStorage:fail the length of params.key should be greater than or equal to 1 | 参数校验未通过 | - |
| 117703 | setStorage:fail set storage fail | - | - |
| 117784 | setStorage:fail unregistered API | - | - |
| 117701 | setStorage:fail exceed storage item max length | 存储大小超出单次限制 | 请调整单次存储大小 |
| 117702 | setStorage:fail exceed storage max size 10Mb | 存储大小超出整体限制 | 请调整整体的存储大小。适时清理存储 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-set-storage&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  data: unknown[]
  key: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  setStorage: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callSetStorage(options: CapabilityOptions) {
  const result = taroRuntime.setStorage({
    ...options,
    success: (value) => {
      console.log('tt.setStorage success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.setStorage fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.setStorage return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
