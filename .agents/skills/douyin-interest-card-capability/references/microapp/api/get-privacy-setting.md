# tt.getPrivacySetting

查询隐私授权情况。隐私合规开发指南详情可见 《 小程序隐私协议开发指南 》

## 能力信息

- 调用入口：`tt.getPrivacySetting`
- 调用形式：异步
- 能力分类：`open-interface/privacy`
- 最低基础库：`3.19.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/privacy/tt-getPrivacySetting

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.19.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.19.0 | "getPrivacySetting:ok" |
| `res.privacyContractName` | string | 未标注 | - | 3.19.0 | 隐私授权协议的名称 |
| `res.needAuthorization` | boolean | 未标注 | - | 3.19.0 | 是否需要用户授权隐私协议<br>如果开发者没有在[小程序后台-基础设置-类目与配置-用户隐私保护指引]中声明隐私收集类型则会返回 false；<br>如果开发者声明了隐私收集，且用户之前同意过隐私协议则会返回 false；<br>如果开发者声明了隐私收集，且用户还没同意过则返回 true；<br>如果用户之前同意过、但后来小程序又新增了隐私收集类型也会返回 true； |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.19.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.19.0 | "getPrivacySetting:fail" + 详细错误信息 |

## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-get-privacy-setting)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getPrivacySetting: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetPrivacySetting(options: CapabilityOptions) {
  const result = taroRuntime.getPrivacySetting({
    ...options,
    success: (value) => {
      console.log('tt.getPrivacySetting success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getPrivacySetting fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getPrivacySetting return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
