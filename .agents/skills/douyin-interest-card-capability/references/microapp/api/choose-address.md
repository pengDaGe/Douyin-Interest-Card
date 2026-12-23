# tt.chooseAddress

获取用户收货地址。调起用户编辑收货地址原生界面,并在编辑完成后返回用户选择的地址。

## 能力信息

- 调用入口：`tt.chooseAddress`
- 调用形式：异步
- 能力分类：`open-interface/delivery-address`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/delivery-address/tt-choose-address

## 使用前检查

- 前置条件：该 API 需要用户授权方可调用，详细信息可参考 用户授权

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "chooseAddress:ok" |
| `res.userName` | string | 未标注 | - | 1.0.0 | 收货人姓名 |
| `res.provinceName` | string | 未标注 | - | 1.0.0 | 国标收货地址第一级地址 |
| `res.cityName` | string | 未标注 | - | 1.0.0 | 国标收货地址第二级地址 |
| `res.countyName` | string | 未标注 | - | 1.0.0 | 国标收货地址第三级地址 |
| `res.detailInfo` | string | 未标注 | - | 1.0.0 | 详细收货地址信息 |
| `res.telNumber` | string | 未标注 | - | 1.0.0 | 收货人手机号码 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.0.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.0.0 | "chooseAddress:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 103995 | chooseAddress:fail cancel | 用户取消 | 用户取消，不需要特殊处理 |
| 103990 | chooseAddress:fail auth deny | 拒绝授权 | 用户未授予小程序授权，请引导用户按需授权，详情参考 用户授权 |
| 103979 | chooseAddress:fail api scope is not declared in the privacy agreement | 隐私能力不在申请的 scope 内 | 检查隐私协议 |
| 103991 | chooseAddress:fail Internal error: no api callback | api无回调 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.86&entry=pages/API/tt-choose-address&codes_select=ttml,ttss,js&sdk_version=1.0.0.54)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  chooseAddress: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callChooseAddress(options: CapabilityOptions) {
  const result = taroRuntime.chooseAddress({
    ...options,
    success: (value) => {
      console.log('tt.chooseAddress success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.chooseAddress fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.chooseAddress return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
