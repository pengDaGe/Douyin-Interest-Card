# tt.CanvasContext.createLinearGradient

注意：该接口已停止维护，建议使用 Canvas 组件 V2

## 能力信息

- 调用入口：`tt.CanvasContext.createLinearGradient`
- 调用形式：异步
- 能力分类：`canvas/v1/canvas-context`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/canvas/v1/canvas-context/create-linear-gradient

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `Taro.createCanvasContext(canvasId)` 取得 `CanvasContext` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CanvasContextInstance = { createLinearGradient: (...args: unknown[]) => unknown }

export function callCanvasContextCreateLinearGradient(
  instance: CanvasContextInstance,
  ...args: unknown[]
) {
  const result = instance.createLinearGradient(...args)
  console.log('tt.CanvasContext.createLinearGradient result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
