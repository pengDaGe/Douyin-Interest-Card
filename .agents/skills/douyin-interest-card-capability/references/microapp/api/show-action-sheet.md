# tt.showActionSheet

显示操作菜单。

## 能力信息

- 调用入口：`tt.showActionSheet`
- 调用形式：异步
- 能力分类：`interface/interfeedback`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/interface/interfeedback/tt-show-action-sheet

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `itemColor` | string | 否 | - | 2.62.0 | 按钮的文字颜色，仅支持十六进制 |
| `alertText` | string | 否 | - | 2.62.0 | 警示文案 |
| `itemList` | array | 是 | - | 1.0.0 | 菜单的选项，最多支持 6 个选项 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "showActionSheet:ok" |
| `res.tapIndex` | number | 未标注 | - | 1.0.0 | 用户点击次序，从 0 开始计数 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "showActionSheet:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 102801 | showActionSheet:fail User canceled, nothing choose. | 用户取消 | - |
| 102899 | showActionSheet:fail params.%d should be %d | 参数校验错误 | - |
| 102802 | showActionSheet:fail ActionSheet is existed, can not show again | 重复展示 | - |
| 102891 | showActionSheet:fail Internal error: no api callback | - | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.44&entry=pages/API/tt-show-action-sheet&codes_select=js,ttml&origin=https%3A%2F%2Fdeveloper.open-douyin.com%2Fdocs%2Fresource%2Fzh-CN%2Fmini-app%2Fdevelop%2Fapi%2Finterface%2Finterfeedback%2Ftt-show-action-sheet%2F)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  itemColor?: string
  alertText?: string
  itemList: unknown[]
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  showActionSheet: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callShowActionSheet(options: CapabilityOptions) {
  const result = taroRuntime.showActionSheet({
    ...options,
    success: (value) => {
      console.log('tt.showActionSheet success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.showActionSheet fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.showActionSheet return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
