# tt.createStickerManager

获取传入贴纸 ID 对应的算法管理器。

## 能力信息

- 调用入口：`tt.createStickerManager`
- 调用形式：同步
- 能力分类：`ai-ar/effect-sticker`
- 最低基础库：`2.32.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/ai-ar/effect-sticker/create-sticker-manager

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `stickerId` | string | 是 | - | 2.32.0 | 需要使用的贴纸的 ID |

## 返回值

返回 `StickerManager` 实例。实例属性和方法见下方说明。

## 返回实例：`StickerManager`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `load` | 加载对应传入 ID 的贴纸。 | 2.32.0 | [原子能力说明](sticker-manager-load.md) |
| `onError` | 设置当前 StickerManager 的加载失败回调。 | unknown | - |
| `onLoad` | 设置当前 StickerManager 的加载成功回调。 | unknown | - |

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  stickerId: string
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  createStickerManager: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateStickerManager(options: CapabilityOptions) {
  const result = taroRuntime.createStickerManager({
    ...options,
  })
  console.log('tt.createStickerManager return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
