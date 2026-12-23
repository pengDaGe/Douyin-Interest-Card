# tt.getExtConfigSync

获取第三方平台自定义的数据字段。 tt.getExtConfig 的同步版本。

## 能力信息

- 调用入口：`tt.getExtConfigSync`
- 调用形式：同步
- 能力分类：`third-party-platform`
- 最低基础库：`1.16.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/third-party-platform/tt-get-ext-config-sync

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `extConfig` | object | 未标注 | - | 1.16.0 | 第三方平台自定义的数据 |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.65&entry=pages/API/tt-get-ext-config-sync&codes_select=js,ttml,ttss&sdk_version=1.0.0.49)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { getExtConfigSync: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetExtConfigSync(...args: unknown[]) {
  const result = taroRuntime.getExtConfigSync(...args)
  console.log('tt.getExtConfigSync result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
