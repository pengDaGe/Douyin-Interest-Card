# button-openWebcastRoom

通过 Button 跳转到指定抖音号的直播间。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="openWebcastRoom"`
- 能力分类：`open-capacity`
- 最低基础库：`2.92.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-open-webcast-room

## 使用前检查

- 前置条件：需要在小程序控制台为对应抖音号申请跳转抖音直播间能力。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | openWebcastRoom | 2.92.0 | 固定为 openWebcastRoom。 |
| `dataAwemeId` | string | 是 | - | 2.92.0 | 主播抖音号，只支持小程序绑定的抖音企业机构号。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onOpenWebcastRoom` | function/event | 否 | - | 2.92.0 | 跳转结果事件；event.detail 包含 errMsg 和 errNo。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 10101 | platform auth deny | 能力权限错误。 | 检查小程序和抖音号的能力授权。 |
| 20001 | param should be string / param awemeId is required | 参数类型错误或缺少 awemeId。 | 检查 dataAwemeId。 |
| 21500 | The session id is unavailable | 用户未登录，无法取得 sessionid。 | 提示用户登录后重试。 |
| 21501 | server error | 网络错误。 | 检查网络后重试。 |
| 21502 | server data error | 服务端网关错误。 | 记录完整错误并稍后重试。 |
| 21100 | host open schema fail | 宿主打开 schema 失败。 | 记录完整错误并提供降级路径。 |
| 21504 | room is not living | 直播间未开播。 | 提示当前未开播。 |
| 10401 | awemeId not support / awemeId not exist | 抖音号未绑定、类型不支持或不存在。 | 使用小程序绑定的有效抖音企业机构号。 |

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type OpenTypeEvent = { detail?: { errMsg?: string; errNo?: number } }

export default function OpenWebcastRoomButton({ awemeId }: { awemeId: string }) {
  const handleResult = (event: OpenTypeEvent) => {
    if (event.detail?.errNo) {
      console.error('打开直播间失败', event.detail)
      return
    }
    console.log('打开直播间成功', event.detail)
  }

  return (
    <Button
      openType='openWebcastRoom'
      dataAwemeId={awemeId}
      onOpenWebcastRoom={handleResult}
    >
      进入直播间
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
