# tt.onAppShow

监听小程序切前台事件，该事件回调参数与 App.onShow 一致。

## 能力信息

- 调用入口：`tt.onAppShow`
- 调用形式：同步
- 能力分类：`foundation/event`
- 最低基础库：`1.46.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/event/tt-on-app-show

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.46.0 | 小程序切前台事件的回调函数。 |
| `callback.params` | object | 是 | - | 1.46.0 | 回调函数参数 |
| `callback.params.scene` | string | 否 | - | 1.46.0 | 小程序切前台的 场景值 |
| `callback.params.referrerInfo` | object | 否 | - | 1.46.0 | 来源信息，从另一个小程序或 App 进入小程序时返回 |
| `callback.params.referrerInfo.appId` | string | 否 | - | 1.46.0 | 来源小程序的 appId |
| `callback.params.referrerInfo.extraData` | object | 否 | - | 1.46.0 | 来源小程序传过来的数据 |
| `callback.params.path` | string | 否 | - | 1.46.0 | 小程序切前台的路径 (代码包路径) |
| `callback.params.query` | object | 否 | - | 1.46.0 | 小程序切前台的 query 参数 |
| `callback.params.showFrom` | enum | 是 | - | 2.7.0 | 唤起小程序页面的来源方式：10 - 用户点击小程序入口 schema，0 - 其它方式（如前后台切换） |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.39&entry=pages/API/tt-on-app-show&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type DouyinTaroRuntime = typeof Taro & {
  onAppShow: (listener: CapabilityListener) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callOnAppShow(listener: CapabilityListener) {
  const result = taroRuntime.onAppShow(listener)
  console.log('tt.onAppShow called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
