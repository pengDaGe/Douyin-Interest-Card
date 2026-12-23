# tt.createOffscreenCanvas

创建离屏 canvas 实例。

## 能力信息

- 调用入口：`tt.createOffscreenCanvas`
- 调用形式：同步
- 能力分类：`canvas/v2`
- 最低基础库：`1.78.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/canvas/v2/tt-create-offscreenCanvas

## 参数

无。

## 返回值

返回 `OffscreenCanvas` 实例。实例属性和方法见下方说明。

## 返回实例：`OffscreenCanvas`

### 实例方法

| 方法 | 说明 | 最低基础库 |
| --- | --- | --- |
| `getContext` | 该方法返回 OffscreenCanvas 的绘图上下文 | 1.78.0 |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createOffscreenCanvas: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateOffscreenCanvas(...args: unknown[]) {
  const result = taroRuntime.createOffscreenCanvas(...args)
  console.log('tt.createOffscreenCanvas result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
