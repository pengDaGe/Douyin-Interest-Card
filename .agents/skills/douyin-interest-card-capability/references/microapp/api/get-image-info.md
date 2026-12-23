# tt.getImageInfo

获取图片信息。

## 能力信息

- 调用入口：`tt.getImageInfo`
- 调用形式：异步
- 能力分类：`media/picture`
- 最低基础库：`1.10.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/picture/tt-get-image-info

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `src` | string | 是 | - | 1.10.0 | 图片路径，可以是相对路径、临时文件路径或存储文件路径，如果是网络图片请参考 获取网络图片信息 ，可通过 tt.chooseImage 获取相册或相机拍摄的图片路径 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.10.0 | 无 |
| `res.path` | string | 未标注 | - | 1.10.0 | 返回图片的本地路径，若为网络图片则该 API 首先会下载图片再返回下载到本地后的临时路径 |
| `res.type` | string | 未标注 | - | 1.10.0 | 图片格式 |
| `res.width` | number | 未标注 | - | 1.10.0 | 图片宽度，单位 px |
| `res.height` | number | 未标注 | - | 1.10.0 | 图片高度，单位 px |
| `res.orientation` | FieldType=12 | 未标注 | - | 2.29.0 | 拍照时设备方向，合法值参考 orientation 的合法值 。orientation 的介绍请参考 链接 |
| `res.errMsg` | string | 未标注 | - | 2.29.0 | "getImageInfo:ok" |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.10.0 | 无 |
| `res.errMsg` | string | 未标注 | - | 1.10.0 | "getImageInfo:fail " + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 110499 | params src is require | src 数组为空 | - |
| 110404 | sandbox is nil | 沙盒为空 | - |
| 110403 | permission denied, read {filePath} | 传入了非法路径 | - |
| 110401 | no such file or directory {filePath} | 传入了不存在的路径 | - |
| 110402 | decode image fail | 传入的路径非图片 | - |
| 110491 | Internal error: Failed to get image info.internal error | 获取图片信息兜底异常内部兜底异常 | - |
| 110405 | download image fail | 图片下载失败 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/picture/tt-get-image-info&prevLink=)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  src: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getImageInfo: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetImageInfo(options: CapabilityOptions) {
  const result = taroRuntime.getImageInfo({
    ...options,
    success: (value) => {
      console.log('tt.getImageInfo success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getImageInfo fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getImageInfo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
