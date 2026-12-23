# tt.createRewardedVideoAd

开发者可以在小程序中使用激励视频广告获得收入。具体接入方式可参考 流量主行为规范 。
暂不支持接口查询广告数据，若需要查看，请在 控制台 ，进入指定小程序后，在 【运营】-> 【商业化变现】中查看。

## 能力信息

- 调用入口：`tt.createRewardedVideoAd`
- 调用形式：同步
- 能力分类：`open-interface/ads/rewarded-video`
- 最低基础库：`1.0.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/ads/rewarded-video/tt-createRewardedVideoAd

## 使用前检查

- 使用限制：支持宿主端：抖音、抖音lite、抖火、今日头条（版本9.8.1及以上），西瓜视频（版本8.7.2及以上）

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `params` | object | 是 | - | 1.57.0 | 无 |
| `params.multiton` | boolean | 否 | false | 1.57.0 | 是否开启激励再得广告。仅抖音支持。 |
| `params.multitonRewardTimes` | number | 否 | - | 3.32.0 | 额外观看广告的次数，合法的数据范围为 1～4，multiton 为 true 时必填 |
| `params.multitonRewardMsg` | array | 否 | - | 3.32.0 | 再得广告的奖励文案，用户每看完一个广告都会展示， multiton 为 true 时必填 。文案完整内容为「再看 1 个xxx」，其中 xxx 是 multitonRewardMsg 配置的文案内容，最大长度为 7，文案内容根据 multitonRewardMsg 的配置按顺序展示。若 multitonRewardMsg 长度小于 multitonRewardTimes ，则后续的激励再得广告文案取 multitonRewardMsg 数组最后一个。 |
| `params.progressTip` | boolean | 否 | false | 3.32.0 | 是否开启进度提醒。开启时广告文案为「再看 n 个xxx」，关闭时为「再看 1 个xxx」。其中 n 表示用户当前还需额外观看广告的次数 |
| `params.adUnitId` | string | 是 | - | 1.57.0 | 广告位 id。可从「 开放平台控制台 -进入对应小程序-运营-商业化变现-广告管理」中获取 |

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `RewardedVideoAd` | object | 未标注 | - | 1.57.0 | 返回值为RewardedVideoAd类型 |

## 返回实例：`RewardedVideoAd`

### 实例方法

| 方法 | 说明 | 最低基础库 | 详细说明 |
| --- | --- | --- | --- |
| `destroy` | 销毁激励视频广告实例。 | unknown | - |
| `load` | 当广告素材加载出现错误时，可以通过 load 方法手动加载。 | 1.57.0 | [原子能力说明](rewarded-video-ad-load.md) |
| `offClose` | 解除 绑定 close 事件 的监听器。 | 1.57.0 | [原子能力说明](rewarded-video-ad-off-close.md) |
| `offError` | 解除 绑定 error 事件 的监听器。 | 1.57.0 | [原子能力说明](rewarded-video-ad-off-error.md) |
| `offLoad` | 解除 绑定 load 事件 的监听器。 | 1.57.0 | [原子能力说明](rewarded-video-ad-off-load.md) |
| `onClose` | 绑定 close 事件的监听器。 当用户点击了激励视频广告上的关闭按钮时，会触发 close 事件的监听器。 | 1.57.0 | [原子能力说明](rewarded-video-ad-on-close.md) |
| `onError` | 绑定 error 事件的监听器。 | 1.57.0 | [原子能力说明](rewarded-video-ad-on-error.md) |
| `onLoad` | 绑定 load 事件的监听器。 | 1.57.0 | [原子能力说明](rewarded-video-ad-on-load.md) |
| `show` | 展示广告。 | unknown | - |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 158802 | The adUnitId is closed | 广告位被封禁，自查是否有作弊行为 | - |
| 158802 | The adUnitId is prohibit | 非法广告位 | - |
| 158802 | The adUnitId is invalid | adUnitId为空，传入正确的adUnitId | - |
| 158802 | The adUnitId is empty | 当前宿主不支持，暂时没有支持的计划 | - |
| 158887 | feature is not supported in app | 广告位已关闭，检查广告位是否关闭 | - |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/ide/minicode/AbRGnLh)

```ts
import Taro from '@tarojs/taro'

type DouyinTaroRuntime = typeof Taro & { createRewardedVideoAd: (...args: unknown[]) => unknown }
const taroRuntime = Taro as DouyinTaroRuntime

export function callCreateRewardedVideoAd(...args: unknown[]) {
  const result = taroRuntime.createRewardedVideoAd(...args)
  console.log('tt.createRewardedVideoAd result', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
