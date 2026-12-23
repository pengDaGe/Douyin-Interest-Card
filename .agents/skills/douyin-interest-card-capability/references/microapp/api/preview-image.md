# tt.previewImage

预览一组图片。

## 能力信息

- 调用入口：`tt.previewImage`
- 调用形式：异步
- 能力分类：`media/picture`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/picture/tt-preview-image

## 使用前检查

- 使用限制：当前仅支持除了 heic 之外的常规格式。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `current` | string | 否 | urls[0] 的内容 | 1.0.0 | 当前显示图片的链接，不填则默认为 urls 中的第一张 |
| `showmenu` | boolean | 否 | false | 2.48.0 | 是否显示长按菜单, 菜单支持保存图片至本地相册 |
| `urls` | array | 是 | - | 1.0.0 | 需要预览的图片地址列表。当前仅支持除了 heic 之外的常规格式。 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "previewImage:ok" |
| `res.invalidId` | array | 未标注 | - | 2.48.0 | urls 中不合法的图片的索引 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "previewImage:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 111901 | previewImage:fail urls have no valid files | 图片路径无效文件 | 检查url入参是否为有效图片路径 |
| 111999 | previewImage:fail params urls is required | urls为空 | 请检查urls参数是否合法 |
| 111999 | previewImage:fail params urls should be array | urls参数类型需要是array | 请检查urls参数是否合法 |
| 111999 | urls have no valid files | urls参数里没有合法的url | 请检查urls参数是否合法 |
| 111991 | previewImage:fail Internal error: Failed to preview image. | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-preview-image&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  current?: string
  showmenu?: boolean
  urls: unknown[]
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  previewImage: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callPreviewImage(options: CapabilityOptions) {
  const result = taroRuntime.previewImage({
    ...options,
    success: (value) => {
      console.log('tt.previewImage success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.previewImage fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.previewImage return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
