# tt.updateSidebarActivity

实时更新侧边栏活动的圈选用户，将用户和特定侧边栏活动绑定或解绑。详细产品功能见 侧边栏复访营销

## 能力信息

- 调用入口：`tt.updateSidebarActivity`
- 调用形式：异步
- 能力分类：`open-interface/sidebar`
- 最低基础库：`3.26.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/sidebar/tt-update-sidebar-activity

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `type` | enum | 是 | - | 3.26.0 | add：将用户绑定到侧边栏活动​<br>​remove ：将用户与侧边栏活动解绑​ |
| `activity` | string | 是 | - | 3.26.0 | 需要圈选用户的侧边栏活动 id​<br>​创建活动id：使用 OpenAPI 创建营销活动 或在小程序控制台-运营-营销-营销活动-复访营销中创建。​<br>​查询活动id：使用 JsAPI tt.getSidebarActivity 、或在小程序控制台-运营-营销-营销活动-复访营销中查询。 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.26.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.26.0 | "updateSidebarActivity:ok" |
| `res.logId` | string | 未标注 | - | 3.26.0 | 请求的唯一标识​ |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 3.26.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 3.26.0 | "updateSidebarActivity:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 168901 | activity not exist | 活动不存在 | 请进入小程序控制台查看活动id是否已生效 |
| 168903 | server error | 服务端错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 168997 | login canceled by user | 用户取消登陆 | - |
| 168999 | invalid param | 入参类型错误 | 请检查入参类型 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/i2q8PNhc)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  type: "add" | "remove"
  activity: string
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  updateSidebarActivity: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callUpdateSidebarActivity(options: CapabilityOptions) {
  const result = taroRuntime.updateSidebarActivity({
    ...options,
    success: (value) => {
      console.log('tt.updateSidebarActivity success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.updateSidebarActivity fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.updateSidebarActivity return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
