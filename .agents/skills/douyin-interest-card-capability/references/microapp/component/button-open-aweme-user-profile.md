# button-openAwemeUserProfile

通过 Button 跳转到指定抖音号个人页。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="openAwemeUserProfile"`
- 能力分类：`open-capacity`
- 最低基础库：`2.92.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-open-aweme-user-profile

## 使用前检查

- 前置条件：需要在小程序控制台为对应抖音号申请跳转抖音号个人页能力。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | openAwemeUserProfile | 2.92.0 | 固定为 openAwemeUserProfile。 |
| `dataAwemeId` | string | 是 | - | 2.92.0 | 目标抖音号，只支持小程序绑定的品牌号、员工号、合作号。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onOpenAwemeUserProfile` | function/event | 否 | - | 2.92.0 | 跳转结果事件；event.detail 包含 errMsg、errNo，成功时还包含 hasFollowed。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 21100 | openAwemeUserProfile:fail openAwemeUserProfile:%s | 打开个人页失败。 | 记录完整错误并稍后重试。 |
| 10301 | feature is not supported in app | 宿主未实现。 | 提示用户升级客户端或提供降级路径。 |
| 10601 | not login | 用户未登录。 | 提示用户登录后重试。 |
| 21101 | aweme uid is null | 没有绑定目标抖音号。 | 在小程序后台绑定抖音号。 |
| 21102 | awemeId not exist | 抖音号不存在。 | 检查 dataAwemeId。 |
| 21103 | awemeId not support | 抖音号类型不受支持。 | 使用小程序绑定的品牌号、员工号或合作号。 |

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type ProfileEvent = {
  detail?: { errMsg?: string; errNo?: number; hasFollowed?: boolean }
}

export default function OpenAwemeUserProfileButton({
  awemeId,
}: {
  awemeId: string
}) {
  const handleResult = (event: ProfileEvent) => {
    if (event.detail?.errNo) {
      console.error('打开抖音号个人页失败', event.detail)
      return
    }
    console.log('打开抖音号个人页成功', event.detail)
  }

  return (
    <Button
      openType='openAwemeUserProfile'
      dataAwemeId={awemeId}
      onOpenAwemeUserProfile={handleResult}
    >
      查看抖音号
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
