# channel-video

抖音视频跳转组件

## 能力信息

- Taro 组件：`ChannelVideo`
- 能力分类：`unknown`
- 最低基础库：`未确认`
- 能力来源：兴趣卡 OpenCard 组件能力清单

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `ChannelVideo`，使用抖音视频 ID 播放内容，并设置明确的组件尺寸。
- `itemId` 与 `itemIdType` 成对传入：数字视频 ID 使用 `raw`，加密 token 使用 `encrypted`。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- 运行时输入在组件边界检查 `itemId` 确实为字符串，并将 `itemId`、`itemIdType` 作为同一组数据校验和回退。
- 19 位数字 ID 从数据源开始保持字符串；已经进入 JavaScript `number` 的值可能丢失精度，不再通过 `String(number)` 恢复。
- JSX 使用 `itemId`、`itemIdType`；Taro 负责生成目标端属性名。
- 通过 `createChannelVideoContext(id)` 控制播放时，组件 `id` 与 Context 参数保持一致，并通过 `useCardTaro` 取得运行时 API。
- `ChannelVideo` 按抖音视频 ID 播放，与接收 URL `src` 的 `Video` 分开使用。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `itemId` | string | 是 | - | 未确认 | 抖音视频 ID 或加密 token。 |
| `itemIdType` | string | 是 | - | 未确认 | ID 类型，使用 `raw` 或 `encrypted`。 |
| `autoplay` | boolean | 否 | false | 未确认 | 是否自动播放。 |
| `loop` | boolean | 否 | false | 未确认 | 是否循环播放。 |
| `objectFit` | string | 否 | contain | 未确认 | 视频填充方式，使用 `contain`、`fill` 或 `cover`。 |
| `preload` | boolean | 否 | false | 未确认 | 是否预加载视频。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onError` | function/event | 否 | - | 未确认 | 播放失败时触发。 |
| `onPlay` | function/event | 否 | - | 未确认 | 开始播放时触发。 |
| `onPosterLoad` | function/event | 否 | - | 未确认 | 封面加载完成时触发。 |
| `onMetadataLoad` | function/event | 否 | - | 未确认 | 视频元信息加载完成时触发。 |
| `onFirstFrame` | function/event | 否 | - | 未确认 | 首帧渲染时触发。 |
| `onPause` | function/event | 否 | - | 未确认 | 暂停播放时触发。 |
| `onWaiting` | function/event | 否 | - | 未确认 | 等待缓冲时触发。 |
| `onProgress` | function/event | 否 | - | 未确认 | 播放进度变化时触发。 |
| `onStop` | function/event | 否 | - | 未确认 | 停止播放时触发。 |
| `onEnd` | function/event | 否 | - | 未确认 | 播放结束时触发。 |

## 错误码

无元数据。

## Taro 代码示例

来源：[通用 OpenCard 能力说明](https://douyin-ai.bytedance.net/skills/2/7665703674215598884?_withType=true&space=%22douyin_experience%22)

```tsx
import { ChannelVideo } from '@tarojs/components';

const FALLBACK_VIDEO = {
  itemId: '7604038992945787803',
  itemIdType: 'raw' as const,
};

type ChannelVideoDemoProps = {
  itemId?: unknown;
  itemIdType?: unknown;
};

export default function ChannelVideoDemo(props: ChannelVideoDemoProps) {
  const hasValidPair =
    typeof props.itemId === 'string' &&
    ((props.itemIdType === 'raw' && /^\d+$/.test(props.itemId)) ||
      (props.itemIdType === 'encrypted' && props.itemId.startsWith('@')));
  const video = hasValidPair
    ? {
        itemId: props.itemId as string,
        itemIdType: props.itemIdType as 'raw' | 'encrypted',
      }
    : FALLBACK_VIDEO;

  return (
    <ChannelVideo
      id='channel-video-player'
      className='channel-video-player'
      itemId={video.itemId}
      itemIdType={video.itemIdType}
      autoplay
      objectFit='cover'
      preload
      onPlay={(event) => console.log('ChannelVideo play', event.detail)}
      onError={(event) => console.error('ChannelVideo error', event.detail)}
    />
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
