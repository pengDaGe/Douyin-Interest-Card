# tt.preloadChannelVideo

按抖音视频 ID 预加载 ChannelVideo 视频资源。

## 能力信息

- 原生 API：`tt.preloadChannelVideo`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.preloadChannelVideo`
- 能力分类：`media/channel-video`
- 最低基础库：`未确认`
- 是否需要用户授权：`"unknown"`
- 能力来源：兴趣卡 OpenCard API 能力清单

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.preloadChannelVideo({ itemId, type })` 预加载抖音视频。
- 调用语义：返回 Promise；`itemId` 为数字视频 ID 时 `type` 使用 `raw`，为加密 token 时使用 `encrypted`。
- H5 facade：不支持，调用会抛出 `[open-card] preloadChannelVideo is nonsupport in h5`。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `itemId` | string | 是 | - | - | 抖音视频 ID 或加密 token。 |
| `type` | string | 是 | - | - | ID 类型，使用 raw 或 encrypted。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[通用 OpenCard 能力说明](https://douyin-ai.bytedance.net/skills/2/7665703674215598884?_withType=true&space=%22douyin_experience%22)

```tsx
import { useCardTaro } from '@tarojs/taro';

export default function ChannelVideoPreloader({ itemId }: { itemId: string }) {
  useCardTaro((taro) => {
    void taro
      .preloadChannelVideo({ itemId, type: 'raw' })
      .then((result) => console.log('preloadChannelVideo success', result))
      .catch((error) => console.error('preloadChannelVideo fail', error));
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
