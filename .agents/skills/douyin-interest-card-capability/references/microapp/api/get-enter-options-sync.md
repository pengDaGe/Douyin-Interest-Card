# tt.getEnterOptionsSync

获取本次小程序启动时的参数。如果当前是冷启动，则返回值与 App.onLaunch 的回调参数一致；如果当前是热启动，则返回值与 App.onShow 一致。​

## 能力信息

- 调用入口：`tt.getEnterOptionsSync`
- 调用形式：同步
- 能力分类：`foundation/lifecycle`
- 最低基础库：`2.12.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/lifecycle/tt-get-enter-options-sync

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `LaunchOptions` | object | 未标注 | - | 2.12.0 | 返回对象 |
| `LaunchOptions.query` | object | 未标注 | - | 2.12.0 | 小程序启动参数​ |
| `LaunchOptions.path` | string | 未标注 | - | 2.12.0 | 小程序启动页面路径​ |
| `LaunchOptions.scene` | string | 未标注 | - | 2.12.0 | 小程序启动 场景值 |
| `LaunchOptions.refererInfo` | object | 未标注 | - | 2.12.0 | 来源信息，从另一个小程序进入小程序时会有具体信息，否则返回 {}​ |
| `LaunchOptions.refererInfo.appId` | string | 未标注 | - | 2.12.0 | 来源小程序的 appId​ |
| `LaunchOptions.refererInfo.extraData` | object | 未标注 | - | 2.12.0 | 来源小程序传过来的数据，场景值为 "011009" 或 "011010" 时支持​ |
| `LaunchOptions.showFrom` | enum | 未标注 | - | 2.12.0 | 唤起小程序的方式，10 表示通过 schema 唤起，0 表示从后台切入前台​ |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.22&entry=pages/API/tt-get-enter-options-sync&codes_select=ttml,ttss,js)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getEnterOptionsSync: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetEnterOptionsSync(...args: unknown[]) {
  const result = taroRuntime.getEnterOptionsSync(...args)
  console.log('tt.getEnterOptionsSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
