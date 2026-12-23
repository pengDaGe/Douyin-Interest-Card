# 前端：流式调用接入说明

## 适用范围

当你在 Taro 小程序或 H5 中，需要通过现有 `Network.streamSse` 接口消费 AI 平台流式返回时，读取本文件。

本文重点说明流式调用；图片生成只补充前端边界和超时要求，具体请求字段以服务端 `generate-and-media.md` 为准。

## 前后端边界

- 前端无论什么环境，都调用本业务服务的 `/api/ai-platform/*` 接口，不直接拼 AI 平台 OpenAPI 域名。
- 开发/线上差异由服务端处理：`APP_ENV=DEV` 时直调 `https://open.douyin.com` 并透传 `access-token`，`APP_ENV!=DEV` 时调用云调用域名并依赖平台注入鉴权。
- 前端超时必须服从宿主网络层上限。Taro 小程序 `Cloud.callContainer` 或封装了该能力的网络层，`params.init.timeout` 最大为 `60_000ms`；不要在前端容器调用里设置 `120_000ms`。服务端下游调用仍可按服务端规范设置 `120_000ms`。

## 基于 `streamSse` 的真实调用约定

1. 调用入口是 `await Network.streamSse(...)`
2. 默认方法是 `POST`
3. `onMessage(frame)` 收到的是每一帧 SSE 的 `data:` 内容
4. 返回值只有一个 `close()`，用于主动中断流
5. 流关闭时触发 `onComplete()`

也就是说，前端现在拿到的不是完整 SSE 事件对象，而是被网络层提取后的 `data` 字符串。

## 推荐的数据约定

由于当前 `streamSse` 只透出 `data`，前端最稳妥的做法是让服务端把业务事件放进 `data` 的 JSON 中，例如：

```text
data: {"type":"delta","content":"你"}

data: {"type":"delta","content":"好"}

data: {"type":"done"}
```

这样前端只需要在 `onMessage(frame)` 里 `JSON.parse(frame)`，再按 `type` 分发即可。

补充注意事项：

- 不同运行环境里，SSE `onMessage` 的回调入参结构可能不完全一致。本地 H5 / fetch 模式下，常见情况是直接收到字符串；但在线上小程序或部分宿主封装环境里，也可能收到 `{ data: "..." }` 这类对象
- 前端接入时应优先在网络层或 service 层统一做一层归一化，兼容“字符串”和“对象包一层 `data`”两种形态，再交给业务层做 `JSON.parse` 和 `type` 分发；不要把某一种宿主环境下的回调结构当成固定协议

## 推荐接入方式

把流式解析放在 service 层，页面层只消费已经整理好的业务回调：

1. 页面触发发送消息
2. service 调用 `Network.streamSse`
3. service 在 `onMessage` 中解析每个 `frame`
4. service 把 `delta / done / error` 转成页面易用的回调
5. 页面卸载或用户点击“停止生成”时调用 `close()`

## 最小示例

```ts
const task = await Network.streamSse({
	url: '/api/ai-platform/stream',
	method: 'POST',
	timeout: 60000,
	data: requestBody,
	onMessage(frame) {
		const chunk = JSON.parse(frame);
		if (chunk.type === 'delta') {
			appendAnswer(chunk.content);
		}
		if (chunk.type === 'done') {
			finishAnswer();
		}
	},
	onComplete() {
		setStreaming(false);
	}
});

task.close();
```

## 图片生成前端调用形态

图片生成前端也只调用本业务服务接口。小程序容器调用超时不得超过 `60_000ms`；如果图片生成超过前端容器上限，应由服务端完成下游长耗时调用并返回结构化错误或结果：

```ts
const result = await Network.request({
	url: '/api/ai-platform/image-generate',
	method: 'POST',
	timeout: 60000,
	data: requestBody
});
```

## 视频生成前端调用形态

视频生成是异步任务，前端不要用一个长请求等待最终视频结果：

1. 调用 `/api/ai-platform/video-generate` 提交任务，拿到 `TaskId`
2. 调用 `/api/ai-platform/query-video-task` 查询状态
3. 前端轮询每次请求的超时不超过 `60_000ms`
4. 总轮询时长、退避间隔和失败提示由 service 层控制

完整 demo 见：

- [`examples/frontend/ai-platform-client.example.tsx`](/examples/frontend/ai-platform-client.example.tsx)

## 状态管理建议

- `isStreaming`：当前是否正在生成
- `answerText`：累计拼接后的回答
- `streamTask`：保存 `close()`，用于“停止生成”或页面卸载
- `streamError`：业务错误信息

不要在页面层直接处理原始 SSE 字符串；页面只接收已经解析好的增量文本和状态变更。

## 消息流布局注意点

如果流式内容所在页面会在滚动区内连续展示多条消息，并且页面使用了背景图，需要额外处理滚动区容器的底色；否则内容变多后，背景图下方可能出现空白。

推荐修复方式：

- 在 `ScrollView` 和消息列表容器上补齐与页面背景一致的底色，确保多消息时背景色覆盖整个滚动区域
- 为消息列表容器增加 `min-h-full`，保证背景色始终撑满内容区

如果页面存在固定底部输入栏，也要确认消息滚动区和外层内容容器的高度关系正确，避免只给内层消息项设置背景，导致滚动到底部时露出空白区域。

## 当前实现的一个注意点

在不修改网络层的前提下：

- 业务错误建议由服务端通过 `data` 显式下发，例如 `{"type":"error","message":"xxx"}`
- `onComplete` 负责收尾
- 真正的网络异常是否可见，取决于底层实现和调用方是否额外包一层 `catch`
