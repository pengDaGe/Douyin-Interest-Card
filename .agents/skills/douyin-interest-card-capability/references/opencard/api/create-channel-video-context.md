# tt.createChannelVideoContext

创建 ChannelVideo 上下文，用于控制播放、暂停和停止。

## 能力信息

- 原生 API：`tt.createChannelVideoContext`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.createChannelVideoContext`
- 能力分类：`media/channel-video`
- 最低基础库：`未确认`
- 是否需要用户授权：`"unknown"`
- 能力来源：兴趣卡 OpenCard API 能力清单

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.createChannelVideoContext(id)` 获取当前卡片的 ChannelVideo 上下文。
- 调用语义：返回上下文对象；组件 `id` 与调用参数保持一致，通过返回对象调用 `play()`、`pause()`、`stop()`。
- H5 facade：不支持，调用会抛出 `[open-card] createChannelVideoContext is nonsupport in h5`。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `id` | string | 是 | - | - | ChannelVideo 组件的 id。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[通用 OpenCard 能力说明](https://douyin-ai.bytedance.net/skills/2/7665703674215598884?_withType=true&space=%22douyin_experience%22)

```tsx
import { Button, ChannelVideo, View } from '@tarojs/components';
import { useCardTaro } from '@tarojs/taro';
import { useRef } from 'react';

export default function ChannelVideoController({ itemId }: { itemId: string }) {
  const contextRef = useRef<ReturnType<openCardTaro['createChannelVideoContext']>>();

  useCardTaro((taro) => {
    contextRef.current = taro.createChannelVideoContext('channel-video-player');
    console.log('createChannelVideoContext success', contextRef.current);
  });

  return (
    <View>
      <ChannelVideo id='channel-video-player' itemId={itemId} itemIdType='raw' />
      <Button onClick={() => contextRef.current?.play()}>播放</Button>
      <Button onClick={() => contextRef.current?.pause()}>暂停</Button>
    </View>
  );
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
