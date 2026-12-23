# button-joinGroup

通过 Button 跳转加入指定群聊。

## 能力信息

- Taro 组件：`Button`
- 固定属性：`openType="joinGroup"`
- 能力分类：`open-capacity`
- 最低基础库：`2.69.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/open-capacity/button-join-group

## 使用前检查

- 使用限制：使用组件的小程序 appId 必须与创建群时群主授权的 appId（client_key）一致。

## 属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 是 | joinGroup | 2.69.0 | 固定为 joinGroup。 |
| `groupId` | string | 是 | - | 2.69.0 | 通过创建聊天群或查询群信息取得的群聊 id。 |
| `dataIsHalfPage` | boolean | 否 | false | 2.88.0 | 是否开启半屏模式。 |

## 事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onJoinGroup` | function/event | 否 | - | 2.69.0 | 加群结果事件；event.detail 包含 errMsg 和 errNo。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 20000 | onJoinGroup:fail invalid params | 缺少参数。 | 检查 groupId。 |
| 21100 | onJoinGroup:fail service error | 下游服务异常。 | 记录完整错误并稍后重试。 |
| 21101 | onJoinGroup:fail Internal error | 参数错误。 | 检查群聊参数。 |
| 21102 | onJoinGroup:fail have no permission | 获取群信息失败。 | 检查群权限和群状态。 |
| 21103 | onJoinGroup:fail login failed | 登录失败。 | 提示用户登录后重试。 |
| 21104 | onJoinGroup:fail get openid fail | 获取 openid 失败。 | 记录完整错误并稍后重试。 |
| 2150004 | appId mismatch | 组件 appId 与群主授权创建群时的 client_key 不一致。 | 使用同一 appId 创建群并调用组件。 |

## Taro 代码示例

```tsx
import { Button } from '@/components/ui/button'

type OpenTypeEvent = { detail?: { errMsg?: string; errNo?: number } }

export default function JoinGroupButton({ groupId }: { groupId: string }) {
  const handleResult = (event: OpenTypeEvent) => {
    if (event.detail?.errNo) {
      console.error('加入群聊失败', event.detail)
      return
    }
    console.log('加入群聊成功', event.detail)
  }

  return (
    <Button openType='joinGroup' groupId={groupId} onJoinGroup={handleResult}>
      加入群聊
    </Button>
  )
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
