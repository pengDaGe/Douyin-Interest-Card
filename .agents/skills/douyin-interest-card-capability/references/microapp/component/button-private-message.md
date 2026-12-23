# button-privateMessage

通过 Button 跳转到指定抖音号的私信会话。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="privateMessage"`
- 能力分类：`open-capacity`
- 最低基础库：`2.82.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-private-message

## 使用前检查

- 前置条件：需要绑定抖音企业机构号，并在小程序控制台申请小程序跳转私信能力。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | privateMessage | 2.82.0 | 固定为 privateMessage。 |
| `dataAwemeId` | string | 是 | - | 2.92.0 | 私信对象的抖音号，只支持小程序绑定的抖音企业机构号。 |
| `dataScene` | string | 否 | - | 2.82.0 | 卡片场景设置为 open_card_im。 |
| `dataImExtra` | string | 否 | - | 2.82.0 | 仅在 dataScene=open_card_im 时生效的 webhook 透传字段。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onPm` | function/event | 否 | - | 2.82.0 | 跳转成功事件，输出 event.detail。 |
| `onError` | function/event | 否 | - | 2.82.0 | 跳转失败事件，使用 console.error 输出 event.detail。 |

## 错误码

无公开错误码元数据。

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type OpenTypeEvent = { detail?: { errMsg?: string; errNo?: number } }

export default function PrivateMessageButton({ awemeId }: { awemeId: string }) {
  return (
    <Button
      openType='privateMessage'
      dataAwemeId={awemeId}
      onPm={(event: OpenTypeEvent) => {
        console.log('打开私信会话成功', event.detail)
      }}
      onError={(event: OpenTypeEvent) => {
        console.error('打开私信会话失败', event.detail)
      }}
    >
      发私信
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
