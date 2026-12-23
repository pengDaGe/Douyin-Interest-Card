# tt.showModal

显示模态弹窗。用于同步用户重要信息，并要求用户进行确认，或执行特定操作以决策下一步骤。

## 能力信息

- 调用入口：`tt.showModal`
- 调用形式：异步
- 能力分类：`interface/interfeedback`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/interfeedback/tt-show-modal

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `title` | string | 否 | - | 1.0.0 | 标题，字数限制为两行 |
| `content` | string | 否 | - | 1.0.0 | 内容，没有字数限制，超长会产生滚动条 |
| `confirmText` | string | 否 | 确定 | 1.0.0 | 确定按钮的文案，最多 4 个字符 |
| `showCancel` | boolean | 否 | true | 1.0.0 | 是否显示取消按钮 |
| `cancelText` | string | 否 | 取消 | 1.0.0 | 取消按钮的文案，最多 4 个字符 |
| `confirmColor` | string | 否 | #F85959 | 2.62.0 | 确认按钮的文字颜色，必须是 16 进制格式的颜色字符串 |
| `cancelColor` | string | 否 | #000000 | 2.62.0 | 取消按钮的文字颜色，必须是 16 进制格式的颜色字符串 |
| `editable` | boolean | 否 | false | 2.62.0 | 是否显示输入框 |
| `placeholderText` | string | 否 | - | 2.62.0 | 显示输入框时的提示文本 |
| `imageSrc` | string | 否 | - | 2.74.0 | 弹出的模态框里展示的图片，只支持宽高比为 2:1 的图片，只支持小程序包内静态资源图片或 ttfile 开头（如通过 tt.downloadFile  或 tt.chooseImage  获取的临时图片地址）的本地图片，不支持网络图片。图片类型  imageSrc 的合法值 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "showModal:ok" |
| `res.confirm` | boolean | 未标注 | - | 1.0.0 | 是否点击了确定按钮 |
| `res.cancel` | boolean | 未标注 | - | 1.0.0 | 是否点击了取消按钮 |
| `res.content` | string | 未标注 | - | 1.0.0 | editable 为 true 时，用户输入的文本 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "showModal:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 102499 | showModal:fail Title and content can't be both empty | 参数校验错误 | - |
| 102491 | showModal:fail Internal error: Activity is null,showModal:fail Internal error: no api callback | 未知错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 102401 | showModal:fail The image aspect ratio must be 2:1 | 图片宽高比必须为 2:1 | - |
| 102402 | showModal:fail imageSrc is invalid | imageSrc属性无效 | - |
| 102403 | showModal:fail unsupported image type | 不支持图片类型 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.17&entry=pages/API/tt-show-modal&codes_select=ttml,ttss,js&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Finterface%2Finterfeedback%2Ftt-show-modal%2F)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  title?: string
  content?: string
  confirmText?: string
  showCancel?: boolean
  cancelText?: string
  confirmColor?: string
  cancelColor?: string
  editable?: boolean
  placeholderText?: string
  imageSrc?: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  showModal: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callShowModal(options: CapabilityOptions) {
  const result = taroRuntime.showModal({
    ...options,
    success: (value) => {
      console.log('tt.showModal success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.showModal fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.showModal return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
