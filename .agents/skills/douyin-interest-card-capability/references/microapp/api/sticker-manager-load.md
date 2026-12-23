# tt.StickerManager.load

加载对应传入 ID 的贴纸。

## 能力信息

- 调用入口：`tt.StickerManager.load`
- 调用形式：同步
- 能力分类：`open-interface/ai-ar/effect-sticker/sticker-manager`
- 最低基础库：`2.32.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/ai-ar/effect-sticker/sticker-manager/sticker-manager-load

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `贴纸能力创建接口返回的 StickerManager 实例` 取得 `StickerManager` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type StickerManagerInstance = { load: (...args: unknown[]) => unknown }

export function callStickerManagerLoad(
  instance: StickerManagerInstance,
  ...args: unknown[]
) {
  const result = instance.load(...args)
  console.log('tt.StickerManager.load result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
