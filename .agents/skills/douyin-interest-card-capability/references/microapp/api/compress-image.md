# tt.compressImage

压缩图片接口，可选压缩质量，并可以产出压缩后的图片到本地临时文件。仅对 jpg 格式图片有效。

## 能力信息

- 调用入口：`tt.compressImage`
- 调用形式：异步
- 能力分类：`media/picture`
- 最低基础库：`1.28.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/picture/tt-compress-image

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `quality` | number | 否 | 80 | 1.28.0 | 压缩质量，范围 0 ~ 100，数值越小，质量越低，压缩率越高 |
| `src` | string \| array | 是 | - | 1.28.0 | 图片路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.28.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.28.0 | "compressImage:ok" |
| `res.tempFilePath` | string \| array | 未标注 | - | 1.28.0 | 压缩完成后的文件的临时路径 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.28.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.28.0 | "compressImage:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 112102 | compressImage:fail decode image fail | 传入非图片 | 检查传入的资源路径是否为图片资源 |
| 112101 | compressImage:fail no such file or directory ${src} | 文件或目录不存在 | 检查路径 |
| 112199 | compressImage:fail params src is required | src为空 | 检查src参数 |
| 112199 | compressImage:fail params src type is not string type | src类型错误 | 检查src参数 |
| 112199 | compressImage:fail params.src should be string, but got xxx or params.src should be array, but got xxx | 入参错误 | 检查入参 |
| 112199 | compressImage:fail src is invalid | src类型错误 | 检查src参数 |
| 112104 | compressImage:fail batch compress images fail | 压缩失败 | 压缩失败，请 创建工单 反馈，会有专人协助您解决问题 |
| 112103 | compressImage:fail permission denied, read xxx | 无权限错误 | 请传入ttfile://temp或ttfile://user路径 |
| 112191 | internal error | 内部错误，是整个API的兜底catch | - |
| 112106 | compressImage:fail compress image fail | 压缩失败 | 压缩失败，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/picture/tt-compress-image&prevLink=)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  quality?: number
  src: unknown[]
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  compressImage: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCompressImage(options: CapabilityOptions) {
  const result = taroRuntime.compressImage({
    ...options,
    success: (value) => {
      console.log('tt.compressImage success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.compressImage fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.compressImage return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
