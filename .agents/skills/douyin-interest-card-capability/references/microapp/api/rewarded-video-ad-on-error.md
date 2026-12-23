# tt.RewardedVideoAd.onError

绑定 error 事件的监听器。

## 能力信息

- 调用入口：`tt.RewardedVideoAd.onError`
- 调用形式：同步
- 能力分类：`open-interface/ads/rewarded-video`
- 最低基础库：`1.57.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/ads/rewarded-video/onError

## 使用前检查

- 使用限制：注意，目前只能在抖音使用该方法，今日头条等宿主暂不支持。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.57.0 | 广告组件拉取广告素材时如果发生错误，会触发 error 事件的监听器。 |
| `callback.input` | object | 是 | - | 1.57.0 | 1 |
| `callback.input.errMsg` | string | 是 | - | 1.57.0 | 错误信息 |
| `callback.input.errCode` | number | 是 | - | 1.57.0 | 错误码 |

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 139903 | The video advertisement for current adUnitId doesn't exist | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 139902 | The adUnitId is closed | 广告位已关闭，检查广告位是否关闭 | - |
| 139902 | The adUnitId is prohibit | 广告位被封禁，自查是否有作弊行为 | - |
| 139902 | The adUnitId is invalid | 非法广告位 | - |
| 139902 | The adUnitId is empty | adUnitId为空，传入正确的adUnitId | - |
| 139987 | feature is not supported in app | 当前宿主不支持，暂时没有支持的计划 | - |
| 139908 | Reward video ad is playing, can't show now!Interstitial Ad is showing, can't show now!app in background is not support show ad | 正在展示激励/插屏广告，不要重复调用展示小程序处于后台不允许调用广告展示 | - |
| 139906 | request ad failed:%s, serverCode=%ld | 小程序框架内部错误，有需要请拉客服咨询 | - |
| 158804 | rewarded video ad is destroyed | 激励视频广告已销毁 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.133&entry=pages/API/rewarded-video-ad-on-error&codes_select=ttml,js,ttss&sdk_version=1.0.0.173)

先通过 `Taro.createRewardedVideoAd(...) 返回的实例` 取得 `RewardedVideoAd` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type RewardedVideoAdInstance = { onError: (listener: CapabilityListener) => unknown }

export function callRewardedVideoAdOnError(
  instance: RewardedVideoAdInstance,
  listener: CapabilityListener,
) {
  const result = instance.onError(listener)
  console.log('tt.RewardedVideoAd.onError called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
