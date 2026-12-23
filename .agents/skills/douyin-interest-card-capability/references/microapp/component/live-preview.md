# live-preview

可以在小程序内展示抖音直播预览流的组件。

## 能力信息

- 原生标签：`<live-preview>`
- 能力分类：`media-component`
- 最低基础库：`2.81.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/media-component/live-preview

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `aweme-id` | string | 是 | - | 2.81.0 | 主播的抖音 id |
| `title` | string | 否 | - | 2.81.0 | 直播描述文案，仅展示2行字符，超过则不展示，若未填写则采用直播间的标题文案 |
| `image-src` | string | 否 | - | 2.81.0 | 图片banner地址，仅支持本地地址banner 展示静态活动图片 ，点击banner不进入抖音直播间；未放置banner图则使用默认的透明兜底图片 |
| `hide-header` | boolean | 否 | false | 2.81.0 | 是否隐藏组件头部，头部包含主播抖音头像，主播抖音名称 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `bindUserPage` | function/event | 否 | - | 2.81.0 | 进入抖音个人主页回调 |
| `bindLiveRoom` | function/event | 否 | - | 2.81.0 | 进入抖音直播间回调 |
| `bindLiveStatus` | function/event | 否 | - | 2.81.0 | 直播间状态变化回调（比如说主播未开播、主播关播） |
| `binderror` | function/event | 否 | - | 2.81.0 | 组件出错信息回调 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 155905 | player error / load player script error | - | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 155906 | awemeId not support | 抖音号没有和小程序绑定 | 请检查抖音号是否为小程序绑定品牌号、员工号或合作号 |
| 155907 | awemeId not exist | 抖音号不存在 | 请检查抖音号是否正确 |
| 155985 | network unavailable | 网络问题 | - |
| 155991 | cannot open schemaserver error:${err.err_tips} | 无法跳转schema服务端错误 | 小程序框架异常，请 创建工单 反馈，会有专人协助您解决问题 |
| 155999 | awemeId is required and must be string typeimageSrc should be local path | 参数错误 | 请根据错误信息修改参数类型 |

## Taro 代码示例

```tsx
import type { ElementType } from 'react'
const LivePreview = "live-preview" as unknown as ElementType<Record<string, unknown>>

type DemoProps = { awemeId: string }

export default function LivePreviewDemo({ awemeId }: DemoProps) {
  return <LivePreview awemeId={awemeId} />
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
