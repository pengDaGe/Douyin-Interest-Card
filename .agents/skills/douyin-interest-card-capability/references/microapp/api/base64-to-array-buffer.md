# tt.base64ToArrayBuffer

将 base64 字符串转成 arraybuffer 对象。

## 能力信息

- 调用入口：`tt.base64ToArrayBuffer`
- 调用形式：同步
- 能力分类：`foundation`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/tt-base-64-to-array-buffer

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `str` | string | 是 | - | 1.0.0 | 要转化成 arraybuffer 对象的 base64 字符串 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | ArrayBuffer | 未标注 | - | 1.0.0 | arraybuffer |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/foundation/tt-base-64-to-array-buffer&prevLink=https://developer.open-douyin.com/ide/minicode/JmVwfVv)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { base64ToArrayBuffer: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callBase64ToArrayBuffer(...args: unknown[]) {
  const result = taroRuntime.base64ToArrayBuffer(...args)
  console.log('tt.base64ToArrayBuffer result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
