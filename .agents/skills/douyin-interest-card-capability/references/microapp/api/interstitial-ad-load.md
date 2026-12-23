# tt.InterstitialAd.load

当广告素材加载出现错误时，可以通过 load 方法手动加载。

## 能力信息

- 调用入口：`tt.InterstitialAd.load`
- 调用形式：同步
- 能力分类：`open-interface/ads/interstitial`
- 最低基础库：`1.70.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/ads/interstitial/load

## 使用前检查

- 使用限制：注意，目前只能在抖音使用该方法，今日头条等宿主暂不支持。

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `unkown` | Promise | 未标注 | - | 1.70.0 | 返回值为 Promise 类型。当广告拉取成功时，该 promise 会被 resolve；当发生异常时，该 promise 则被会 reject，异常参数与 error 事件监听的参数相同。 |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 123487 | feature is not supported in app | 当前宿主不支持，暂时没有支持的计划 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-create-interstitial-ad)

先通过 `Taro.createInterstitialAd(...) 返回的实例` 取得 `InterstitialAd` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type InterstitialAdInstance = { load: (...args: unknown[]) => unknown }

export function callInterstitialAdLoad(
  instance: InterstitialAdInstance,
  ...args: unknown[]
) {
  const result = instance.load(...args)
  console.log('tt.InterstitialAd.load result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
