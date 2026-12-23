# tt.removeSavedFile

删除该小程序下用户目录内的文件,用户目录以 ttfile://user 开头。

## 能力信息

- 调用入口：`tt.removeSavedFile`
- 调用形式：异步
- 能力分类：`file`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/tt-remove-saved-file

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `filePath` | string | 是 | - | 1.15.0 | 要删除的文件路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | removeSavedFile:ok |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | 格式为 removeSavedFile:fail + 错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 106801 | permission denied, %s %s | 路径无操作权限 | 请根据错误信息修改参数类型 |
| 106802 | no such file or directory, %s %s | 文件不存在 | 请查看参数是否正确 |
| 106803 | operation not permitted, %s%s | 错误的path类型 | 请根据错误信息修改参数类型 |
| 106899 | param filePath is required | 参数错误 | 请根据错误信息修改参数类型 |
| 161799 | params.filePath should be string, but got %s | 参数错误 | 请根据错误信息修改参数类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqD9uj)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  filePath: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  removeSavedFile: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callRemoveSavedFile(options: CapabilityOptions) {
  const result = taroRuntime.removeSavedFile({
    ...options,
    success: (value) => {
      console.log('tt.removeSavedFile success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.removeSavedFile fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.removeSavedFile return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
