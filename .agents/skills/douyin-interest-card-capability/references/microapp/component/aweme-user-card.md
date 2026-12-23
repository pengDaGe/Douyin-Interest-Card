# aweme-user-card

一键关注抖音号组件，可关注用户、取关用户、跳转个人页。仅抖音 \ 抖音 Lite \ 抖音火山版支持。

## 能力信息

- 原生标签：`<aweme-user-card>`
- 能力分类：`open-capacity`
- 最低基础库：`2.87.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/aweme-user-card

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `width` | number | 否 | 504 | 2.87.0 | 组件宽度（单位：rpx），最小值 544，最大值750 |
| `height` | number | 否 | 144 | 2.87.0 | 组件高度（单位：rpx），最小值 96，最大值288 |
| `left-right-padding` | number | 否 | 32 | 2.87.0 | 组件左右 padding（单位：rpx），最大值 96，最小值 0 |
| `fixed` | boolean | 否 | false | 2.87.0 | 组件是否为fixed布局 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `binderror` | function/event | 否 | - | 2.87.0 | 组件出现错误，event.detail = { errMsg: string }，具体说明可参考： 错误说明 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 156514 | insertFollowAwemeUserCard:fail current miniapp does not bind aweme account | 没有抖音号入参也没有绑定唯一的普通抖音号 | 检查抖音号入参 |
| 156524 | insertFollowAwemeUserCard:fail awemeId not support | 抖音号没有绑定bc关系 | 使用该功能前开发者需要绑定想要关注的抖音号，具体信息请参考关注抖音号能力接入指南。 |
| 172416 | aweme-user-card:fail follow aweme user failed,state is still unfollowed | - | - |
| 172415 | aweme-user-card:fail cannot get aweme account data,xxx | 获取用户信息失败 | 用户网络不佳，若此错误频繁出现建议加入超时重试逻辑 |
| 156521 | the horizontal position of the component must not exceed the bounds of the screen | 组件水平位置不得超出屏幕范围 | 修改组件宽高 |
| 156599 | aweme-id is required and type of aweme-id should be string | aweme-id 参数类型错误 | 检查aweme-id参数类型 |
| 156585 | insertFollowAwemeUserCard:fail network unavailable | 用户错误 | 用户网络不佳，若此错误频繁出现建议加入超时重试逻辑 |
| 156591 | insertFollowAwemeUserCard:fail Internal error: server error | 服务错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 156583 | aweme-user-card: fail platform auth deny | 开发者错误，没有申请appid的权限 | 请查看能力对应文档，申请对应的能力白名单 |
| 156591 | insertFollowAwemeUserCard:fail Internal error xxx | 服务错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 172413 | aweme-user-card:fail login canceled when logging in | 用户取消登录 | 用户取消登录，无需特殊处理 |
| 156523 | aweme-user-card:fail awemeId not exist | 抖音号不存在 | 检查抖音号入参 |

## Taro 代码示例

```tsx
import type { ElementType } from 'react'
const AwemeUserCard = "aweme-user-card" as unknown as ElementType<Record<string, unknown>>

type DemoProps = { awemeId: string }

export default function AwemeUserCardDemo({ awemeId }: DemoProps) {
  return <AwemeUserCard awemeId={awemeId} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
