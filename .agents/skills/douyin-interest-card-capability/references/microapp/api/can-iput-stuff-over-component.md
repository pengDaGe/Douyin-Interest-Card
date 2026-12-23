# tt.canIPutStuffOverComponent

小程序中的一些组件是由客户端实现的，如 video 、 ad 等。如果开发者希望通过 css 等途径往这些组件的上方放置一些其他组件，是需要小程序所在 App 具备一定能力才可以实现的。开发者可以使用本方法在小程序运行时判断某组件上方是否支持放置其他组件，并根据返回结果动态决定小程序页面的实现方式。

## 能力信息

- 调用入口：`tt.canIPutStuffOverComponent`
- 调用形式：同步
- 能力分类：`foundation`
- 最低基础库：`1.59.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/tt-can-i-put-stuff-over-component

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `componentName` | string | 是 | - | 1.59.0 | 小程序组件标签名称，如 "video"、"live-player"、"canvas" 等，更多组件可参考 组件列表 。<br>注：canvas 组件有新旧两种方案，传参有差异，详情请见 canvas 组件 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | boolean | 未标注 | - | 1.59.0 | 返回值是一个布尔值，表示是否支持在该类型组件上放置其他组件。 |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 165299 | canIPutStuffOverComponent:fail inputs[0] should be string, but got xxx | 入参格式不对 | 检查入参 |
| 165299 | canIPutStuffOverComponent:fail invalid component name: xxx | 无效的组件名称 | 检查入参 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/tt-can-i-put-stuff-over-component&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { canIPutStuffOverComponent: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCanIPutStuffOverComponent(...args: unknown[]) {
  const result = taroRuntime.canIPutStuffOverComponent(...args)
  console.log('tt.canIPutStuffOverComponent result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
