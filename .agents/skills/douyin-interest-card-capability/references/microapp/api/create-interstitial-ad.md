# tt.createInterstitialAd

创建插屏广告组件。

## 能力信息

- 调用入口：`tt.createInterstitialAd`
- 调用形式：同步
- 能力分类：`open-interface/ads/interstitial`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/ads/interstitial/tt.createInterstitialAd

## 使用前检查

- 使用限制：注意，目前只能在抖音使用该方法，今日头条等宿主暂不支持。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `params` | object | 是 | - | 1.70.0 | 广告配置参数 |
| `params.adUnitId` | string | 是 | - | 1.70.0 | 单个广告单元的 id。可从「 开放平台控制台 -进入对应小程序-运营-商业化变现-广告管理」中获取 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `InterstitialAd` | object | 未标注 | - | 1.70.0 | InterstitialAd |

## 返回实例：`InterstitialAd`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `destroy` | 注意，目前只能在抖音使用该方法，今日头条等宿主暂不支持。 | 1.70.0 | [原子能力说明](interstitial-ad-destroy.md) |
| `load` | 当广告素材加载出现错误时，可以通过 load 方法手动加载。 | 1.70.0 | [原子能力说明](interstitial-ad-load.md) |
| `offLoad` | 注意，目前只能在抖音使用该方法，今日头条等宿主暂不支持。 | 1.70.0 | [原子能力说明](interstitial-ad-off-load.md) |
| `onLoad` | 注意，目前只能在抖音使用该方法，今日头条等宿主暂不支持。 | 1.70.0 | [原子能力说明](interstitial-ad-on-load.md) |
| `show` | 广告创建后默认是隐藏的，可以通过该方法显示广告。 | 1.70.0 | [原子能力说明](interstitial-ad-show.md) |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 158902 | The adUnitId is invalid | adUnitId不存在 | - |
| 158902 | The adUnitId is empty | adUnitId为空，传入正确的adUnitId | - |
| 158902 | The adUnitId is closed | adUnitId已关闭，请检查是否已关闭adUnitId | - |
| 158902 | The adUnitId is prohibit | adUnitId被封禁，oncall处理 | - |
| 158987 | feature is not supported in app | 当前宿主不支持，暂时没有支持的计划 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-create-interstitial-ad)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createInterstitialAd: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateInterstitialAd(...args: unknown[]) {
  const result = taroRuntime.createInterstitialAd(...args)
  console.log('tt.createInterstitialAd result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
