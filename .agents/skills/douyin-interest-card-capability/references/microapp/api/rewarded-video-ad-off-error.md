# tt.RewardedVideoAd.offError

解除 绑定 error 事件 的监听器。

## 能力信息

- 调用入口：`tt.RewardedVideoAd.offError`
- 调用形式：同步
- 能力分类：`open-interface/ads/rewarded-video`
- 最低基础库：`1.57.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/ads/rewarded-video/offError

## 使用前检查

- 使用限制：注意，目前只能在抖音使用该方法，今日头条等宿主暂不支持。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function/event | 是 | - | 1.57.0 | 广告组件 onError 时的监听函数 |
| `callback.input` | object | 是 | - | 1.57.0 | 1 |
| `callback.input.errMsg` | string | 是 | - | 1.57.0 | 错误信息 |
| `callback.input.errCode` | number | 是 | - | 1.57.0 | 错误码 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.133&entry=pages/API/rewarded-video-ad-off-error&codes_select=ttml,js,ttss&sdk_version=1.0.0.173)

先通过 `Taro.createRewardedVideoAd(...) 返回的实例` 取得 `RewardedVideoAd` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type CapabilityListener = (...args: unknown[]) => void
type RewardedVideoAdInstance = { offError: (listener?: CapabilityListener) => unknown }

export function callRewardedVideoAdOffError(
  instance: RewardedVideoAdInstance,
  listener?: CapabilityListener,
) {
  const result = instance.offError(listener)
  console.log('tt.RewardedVideoAd.offError called', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
