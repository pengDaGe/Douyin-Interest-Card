# tt.getSavedFileList

获取该小程序下用户目录文件列表,用户目录以 ttfile://user 开头。

## 能力信息

- 调用入口：`tt.getSavedFileList`
- 调用形式：异步
- 能力分类：`file`
- 最低基础库：`1.15.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/file/tt-get-saved-file-list

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | "getSavedFileList:ok" |
| `res.fileList` | array | 未标注 | - | 1.15.0 | 文件数组，每一项是一个 FileItem |
| `res.fileList.filePath` | string | 未标注 | - | 1.15.0 | 文件路径 |
| `res.fileList.createTime` | number | 未标注 | - | 1.15.0 | 文件保存时的时间戳，从 1970/01/01 08:00:00 到当前时间的秒数 |
| `res.fileList.size` | number | 未标注 | - | 1.15.0 | 本地文件大小，以字节为单位 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.15.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.15.0 | 格式为 getSavedFileList:fail + 错误信息 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/ijRqF3xQ)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getSavedFileList: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetSavedFileList(options: CapabilityOptions) {
  const result = taroRuntime.getSavedFileList({
    ...options,
    success: (value) => {
      console.log('tt.getSavedFileList success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getSavedFileList fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getSavedFileList return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
