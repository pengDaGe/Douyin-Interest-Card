# button-authorizePrivateMessage

通过 Button 获取用户主动私信授权。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="authorizePrivateMessage"`
- 能力分类：`open-capacity`
- 最低基础库：`2.92.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-authorize-private-message

## 使用前检查

- 前置条件：需要绑定品牌号或员工号，并在小程序控制台申请获取用户私信授权能力。
- 使用限制：用户已授权时无法再次拉起授权组件。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | authorizePrivateMessage | 2.92.0 | 固定为 authorizePrivateMessage。 |
| `dataAwemeId` | string | 是 | - | 2.92.0 | 授权私信对象的抖音号，只支持小程序绑定的品牌号、员工号。 |
| `dataImExtra` | string | 否 | - | 3.15.0 | 通过接口或 webhook 回传的自定义透传字段。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onAuthorizePrivateMessage` | function/event | 否 | - | 2.92.0 | 授权结果事件；event.detail 包含 errMsg 和 errNo，errNo 为 0 时成功。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 21100 | network error | 网络错误。 | 检查网络后重试。 |
| 21101 | server error:%@ | 服务端错误。 | 记录完整错误并稍后重试。 |
| 21102 | request fail:%s, code=%d | 请求授权失败。 | 结合错误信息中的下游错误码排查账号绑定或频控。 |
| 21103 | invalid user | 用户处于青少年模式。 | 当前用户不可使用该能力。 |
| 21104 | guest mode | 用户处于基本模式。 | 当前用户不可使用该能力。 |
| 21105 | feature is not supported in app | 宿主不支持。 | 提示用户升级客户端或提供降级路径。 |
| 21106 | awemeId not exist | 抖音号不存在。 | 检查 dataAwemeId。 |
| 21107 | awemeId not support | 抖音号不是小程序绑定的品牌号或员工号。 | 使用已绑定且已授权的抖音号。 |
| 10502 | cancel | 用户取消。 | 按取消分支处理，不要当成系统异常。 |
| 10601 | not login | 用户未登录宿主。 | 提示用户登录后重试。 |

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type OpenTypeEvent = { detail?: { errMsg?: string; errNo?: number } }

export default function AuthorizePrivateMessageButton({
  awemeId,
}: {
  awemeId: string
}) {
  const handleResult = (event: OpenTypeEvent) => {
    if (event.detail?.errNo) {
      console.error('获取私信授权失败', event.detail)
      return
    }
    console.log('获取私信授权成功', event.detail)
  }

  return (
    <Button
      openType='authorizePrivateMessage'
      dataAwemeId={awemeId}
      onAuthorizePrivateMessage={handleResult}
    >
      授权接收私信
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
