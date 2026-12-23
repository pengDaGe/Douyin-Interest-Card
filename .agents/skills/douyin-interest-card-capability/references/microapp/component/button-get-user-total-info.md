# button-getUserTotalInfo

通过 Button 同时请求授权抖音用户信息和手机号。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="getUserTotalInfo"`
- 能力分类：`open-capacity`
- 最低基础库：`2.74.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-get-user-total-info

## 使用前检查

- 前置条件：该能力仅支持已开通白名单的小程序线上使用。
- 使用限制：组件内置登录流程，不需要先调用 tt.login。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | getUserTotalInfo | 2.74.0 | 固定为 getUserTotalInfo。 |
| `agreement` | Agreement[] | 是 | - | 2.74.0 | 用户协议列表，最多 5 个；每项包含 title 和 https url。 |
| `desc` | string | 否 | - | 2.74.0 | 授权弹窗副标题，最多 75 个字符。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onGetUserTotalInfo` | function/event | 否 | - | 2.74.0 | 授权成功事件；event.detail 包含 errMsg、userInfo、rawData、signature，并可能包含 phoneNumber、encryptedData、iv、cloudId。 |
| `onError` | function/event | 否 | - | 2.74.0 | 授权失败事件；event.detail.errMsg 以 getUserTotalInfo:fail 开头。 |

## 错误码

无公开错误码元数据。

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type UserInfoEvent = {
  detail?: {
    errMsg?: string
    userInfo?: unknown
    phoneNumber?: string
    encryptedData?: string
    iv?: string
  }
}
type ErrorEvent = { detail?: { errMsg?: string } }

export default function GetUserTotalInfoButton({
  agreementUrl,
}: {
  agreementUrl: string
}) {
  return (
    <Button
      openType='getUserTotalInfo'
      agreement={[{ title: '用户协议', url: agreementUrl }]}
      desc='用于完善账号资料和联系信息'
      onGetUserTotalInfo={(event: UserInfoEvent) => {
        console.log('用户授权成功', event.detail)
      }}
      onError={(event: ErrorEvent) => {
        console.error('用户授权失败', event.detail)
      }}
    >
      授权用户信息和手机号
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
