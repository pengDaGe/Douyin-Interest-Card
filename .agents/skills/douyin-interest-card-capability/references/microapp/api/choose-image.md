# tt.chooseImage

从系统相册中选择图片，或使用相机拍摄图片，选取成功后将存入本地临时文件，并在 success 回调中返回相应路径列表。该 API 需要用户授权方可调用，详细信息可参考 用户授权 。

## 能力信息

- 调用入口：`tt.chooseImage`
- 调用形式：异步
- 能力分类：`media/picture`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/media/picture/tt-choose-image

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `count` | number | 否 | 9 | 1.0.0 | 最多可以选择的图片数量，拍照时此选项无效，最大值为 60 |
| `sourceType` | array | 否 | ["album", "camera"] | 1.0.0 | 指定图片来源，详情见 sourceType参数说明 |
| `sizeType` | array | 否 | ["original", "compressed"] | 2.48.0 | 是否选择原图，详情见 sizeType参数说明 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "chooseImage:ok" |
| `res.tempFiles` | array | 未标注 | - | 1.0.0 | 图片对象数组，TempFile 是图片对象 |
| `res.tempFiles.path` | string | 未标注 | - | 1.0.0 | 本地文件路径 |
| `res.tempFiles.size` | number | 未标注 | - | 1.0.0 | 本地文件大小，以字节为单位 |
| `res.tempFilePaths` | array | 未标注 | - | 1.0.0 | 图片的本地文件路径列表 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "chooseImage:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 111887 | feature is not supported in app | 没有实现协议时 | - |
| 111888 | param:data illegal | 图像服务返回数据为空 | - |
| 111880 | privacy permission is not authorized | 用户拒绝隐私协议 | - |
| 111895 | cancel | 在出现“拍照”、“相册选择”、“取消”这个选择列表时选择“取消”用户取消选择/拍摄图片 | - |
| 111891 | Internal error | 不同小程序实例 | - |
| 111891 | Internal error: %sInternal error: %sInternal error: internal auth error | 透传通过BPEA申请媒体权限时返回的错误信息透传图像服务内部错误信息上述错误信息为空时兜底 | - |
| 111892 | native exception $throwable stack:${StackUtil.getStackInfoFromThrowable(throwable, 0, 1)} | 处理选择器返回的图片列表时崩溃 | - |
| 111883 | invalid scope | 传入的 scope 未注册 | - |
| 111879 | api scope is not declared in the privacy agreement | 开启校验且当前 scope 在后台未配置的情况下 | - |
| 111889 | system auth deny | 用户在系统的权限申请弹窗上点击拒绝 | - |
| 111890 | auth deny | 用户在小程序半屏授权弹窗上点击“拒绝”或在小程序设置中关闭了摄像头、相册权限 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/media/picture/tt-choose-image&prevLink=)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  count?: number
  sourceType?: unknown[]
  sizeType?: unknown[]
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  chooseImage: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callChooseImage(options: CapabilityOptions) {
  const result = taroRuntime.chooseImage({
    ...options,
    success: (value) => {
      console.log('tt.chooseImage success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.chooseImage fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.chooseImage return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
