# tt.arrayBufferToBase64

将 arraybuffer 对象转成 base64 字符串。​

## 能力信息

- 调用入口：`tt.arrayBufferToBase64`
- 调用形式：同步
- 能力分类：`foundation`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/tt-array-buffer-to-base-64

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `arraybuffer` | ArrayBuffer | 是 | - | 1.0.0 | 要转化成 base64 字符串的 arraybuffer 对象 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | string | 未标注 | - | 1.0.0 | base64 字符串​ |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/resource/ideCodeLink?path=/zh-CN/mini-app/develop/api/foundation/tt-array-buffer-to-base-64&prevLink=https://developer.open-douyin.com/ide/minicode/JmVKxX7)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { arrayBufferToBase64: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callArrayBufferToBase64(...args: unknown[]) {
  const result = taroRuntime.arrayBufferToBase64(...args)
  console.log('tt.arrayBufferToBase64 result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
