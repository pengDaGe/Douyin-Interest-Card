# aweme-data

直播间状态组件。

## 能力信息

- 原生标签：`<aweme-data>`
- 能力分类：`open-capacity`
- 最低基础库：`2.53.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/aweme-data

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `aweme-id` | string | 是 | - | 2.53.0 | 用户的抖音号，可以进入抖音 App 用户个人主页查看 |
| `type` | enum | 否 | avatar | 2.53.0 | 类型，可以选择头像或昵称 |
| `disable-default` | boolean | 否 | false | 2.53.0 | 是否禁用头像点击的默认行为。 如果为false，点击头像时，如果用户处于直播状态下会跳转到直播间，非直播状态下跳转到个人主页。 如果为 true，点击头像将不会有任何的跳转行为。 |
| `default-avatar` | string | 否 | - | 2.53.0 | 获取信息失败时显示的默认头像 url |
| `default-text` | string | 否 | - | 2.53.0 | 获取信息失败时显示的默认昵称文本 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `binderror` | function/event | 否 | - | 2.53.0 | 当错误发生时触发 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 147806 | awemeId not support | 抖音号没有绑定bc关系 | 使用该功能前开发者需要绑定想要关注的抖音号，具体信息请参考关注抖音号能力接入指南。 |
| 147899 | aweme-id is invalid | 入参无效 | 检查抖音号入参 |
| 147891 | server error | 服务错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 147896 | The session id is unavailable, please check login status | 用户未登录 | 用户未登录，可通过调用 tt.login 帮助用户登录 |
| 147807 | awemeId not exist | 抖音号不存在 | 检查抖音号入参 |
| 147801 | fail to load image | 头像资源加载失败 | 用户网络不佳 |

## Taro 代码示例

```tsx
import { AwemeData } from '@tarojs/components'

type DemoProps = { awemeId: string }

export default function AwemeDataDemo({ awemeId }: DemoProps) {
  return <AwemeData awemeId={awemeId} type='avatar' />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
