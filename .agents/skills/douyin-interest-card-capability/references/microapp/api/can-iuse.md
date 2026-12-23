# tt.canIUse

判断小程序的 API、回调、参数、组件、Page 或 Component 实例的属性和方法等是否在当前版本可用。​

## 能力信息

- 调用入口：`tt.canIUse`
- 调用形式：同步
- 能力分类：`foundation`
- 最低基础库：`1.35.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/tt-can-i-use

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `schema` | string | 是 | - | 1.35.0 | 用来测试的能力，模式为 ${API}.${method}.${param}.${option} 或 ${component}.${attribute}.${option} 或 Page.${method} 或者 Page.${attribute} 或 Component.${method} 或 Component.${attribute} |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | boolean | 未标注 | - | 1.35.0 | 返回值是一个布尔值，表示在当前版本是否可用。​ |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.43&entry=pages/API/pg_tt-can-i-use&codes_select=js,ttml,ttss)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { canIUse: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCanIUse(...args: unknown[]) {
  const result = taroRuntime.canIUse(...args)
  console.log('tt.canIUse result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
