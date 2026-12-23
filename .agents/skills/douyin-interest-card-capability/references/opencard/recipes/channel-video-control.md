# OpenCard ChannelVideo 预加载与控制

- Flow ID：`opencard-channel-video-control`
- 场景：`opencard`
- 能力：`channel-video`、`tt.createChannelVideoContext`；可选 `tt.preloadChannelVideo`

按本 Flow 的 `capability_ids` 和 `optional_capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；同时读取 `${SKILL_DIR}/references/opencard/runtime.md`。不要按能力名拼接文件路径。

## 调用顺序

1. 校验完整的 `itemId + itemIdType`：数字字符串使用 `raw`，加密 token 使用 `encrypted`；19 位 ID 全程保持字符串。
2. 需要预加载时，通过 `useCardTaro` 调用 `taro.preloadChannelVideo({ itemId, type: itemIdType })`。
3. 渲染 `ChannelVideo`，设置稳定 `id`，并原样传入同一组 `itemId`、`itemIdType`。
4. 组件挂载后用同一 `id` 调用 `taro.createChannelVideoContext(id)`，通过返回对象执行 `play()`、`pause()`、`stop()`。

组件 ID 与 Context ID 不一致时禁止控制；不要把 ChannelVideo 降级成普通 Video。H5 不支持预加载和 Context，需真机验证。
