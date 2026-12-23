# tt.StickerProcessor.paintToTexture

将输入的图像纹理经过贴纸处理后绘制到输出图像纹理上。

## 能力信息

- 调用入口：`tt.StickerProcessor.paintToTexture`
- 调用形式：同步
- 能力分类：`ai-ar/effect-sticker/sticker-processor`
- 最低基础库：`2.32.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ai-ar/effect-sticker/sticker-processor/paint-to-texture

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `StickerManager.createStickerProcessor(...) 返回的实例` 取得 `StickerProcessor` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type StickerProcessorInstance = { paintToTexture: (...args: unknown[]) => unknown }

export function callStickerProcessorPaintToTexture(
  instance: StickerProcessorInstance,
  ...args: unknown[]
) {
  const result = instance.paintToTexture(...args)
  console.log('tt.StickerProcessor.paintToTexture result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
