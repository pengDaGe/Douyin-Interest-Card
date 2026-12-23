# tt.InterstitialAd.offLoad

注意，目前只能在抖音使用该方法，今日头条等宿主暂不支持。

## 能力信息

- 调用入口：`tt.InterstitialAd.offLoad`
- 调用形式：同步
- 能力分类：`open-interface/ads/interstitial`
- 最低基础库：`1.70.0`
- 是否需要用户授权：`"unknown"`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/ads/interstitial/offLoad

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

先通过 `Taro.createInterstitialAd(...) 返回的实例` 取得 `InterstitialAd` 实例，再调用该原子方法。

```ts
import Taro from '@tarojs/taro'

type InterstitialAdInstance = { offLoad: (...args: unknown[]) => unknown }

export function callInterstitialAdOffLoad(
  instance: InterstitialAdInstance,
  ...args: unknown[]
) {
  const result = instance.offLoad(...args)
  console.log('tt.InterstitialAd.offLoad result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
