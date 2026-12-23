# tt.getAnalysisInfo

获取视频、直播、个人页场景下，用户访问来源的主播/作者的抖音账号、视频、直播间标识等信息。
范围
小程序的 品牌号 、 员工号

描述
当用户从“品牌号、员工号”的抖音视频/直播间/个人页场景进入小程序时，开发者可以获取到用户访问来源的标识：
作者/主播的抖音号
作者/主播在小程序里的 openId
视频/直播间 id
注意：非“品牌号、员工号”的视频/直播场景进入时，会调用失败。

## 能力信息

- 调用入口：`tt.getAnalysisInfo`
- 调用形式：异步
- 能力分类：`open-interface/analysis-info`
- 最低基础库：`2.99.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/analysis-info/tt-get-analysis-info

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.99.0 | object 类型，属性如下： |
| `res.type` | number | 未标注 | - | 2.99.0 | 场景类型：<br>1：短视频，包含短视频锚点、短视频评论区锚点<br>2：直播间，包含直播间小雪花、讲解卡、小程序优惠券<br>3： 个人页-服务 tab<br>4： 个人页挂载<br>6: 群聊活动场景，分享时传入了 group_activity_id参数 |
| `res.errMsg` | string | 未标注 | - | 2.99.0 | "getAnalysisInfo:ok" |
| `res.roomId` | string | 未标注 | - | 2.99.0 | 直播间 id<br>仅在直播间场景、 个人页-服务 tab 返回，否则为空 |
| `res.anchorId` | string | 未标注 | - | 2.99.0 | 主播 openId<br>仅在直播间场景返回，否则为空 |
| `res.postId` | string | 未标注 | - | 2.99.0 | 作者 openId<br>仅在视频场景、 个人页-服务 tab 和 个人页挂载 3 个场景返回，否则为空 |
| `res.itemId` | string | 未标注 | - | 2.99.0 | 加密视频 id<br>仅在视频场景返回，否则为空 |
| `res.uniqueId` | string | 未标注 | - | 2.99.0 | 主播/作者的抖音号 |
| `res.group_activity_id` | string | 未标注 | - | 2.99.0 | 群聊分享传入的参数，透传<br>仅在群聊场景返回，否则为空 |
| `res.group_id` | string | 未标注 | - | 2.99.0 | 群聊id，从群聊打开的小程序对应的群聊id<br>仅在群聊场景返回，否则为空 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 2.99.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 2.99.0 | "getAnalysisInfo:fail" + 详细错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 171904 | getAnalysisInfo:fail aweme_id not support | 抖音号未绑定bc | 检查抖音号bc关系 |
| 171901 | getAnalysisInfo:fail type is undefined | type未定义 | 在正确的场景调用 |
| 171905 | getAnalysisInfo:fail request failed,Code:28005007,Message:该小程序不支持IM场景 | 不支持im场景 | 当前小程序不支持im场景 |
| 171902 | getAnalysisInfo:fail request failed,Code:%d,Message:%s | 请求出错 | 联系平台oncall解决 |

## Taro 代码示例

来源：[抖音开放平台官网文档](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.146&codes_select=js,ttml,ttss&entry=pages/API/tt-get-analysis-info)

```ts
import Taro from '@tarojs/taro'

type CapabilityOptions = {
  success?: (result: unknown) => void
  fail?: (result: unknown) => void
  [key: string]: unknown
}

type DouyinTaroRuntime = typeof Taro & {
  getAnalysisInfo: (options: CapabilityOptions) => unknown
}
const taroRuntime = Taro as DouyinTaroRuntime

export function callGetAnalysisInfo(options: CapabilityOptions) {
  const result = taroRuntime.getAnalysisInfo({
    ...options,
    success: (value) => {
      console.log('tt.getAnalysisInfo success', value)
      options.success?.(value)
    },
    fail: (error) => {
      console.error('tt.getAnalysisInfo fail', error)
      options.fail?.(error)
    },
  })
  console.log('tt.getAnalysisInfo return', result)
  return result
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
