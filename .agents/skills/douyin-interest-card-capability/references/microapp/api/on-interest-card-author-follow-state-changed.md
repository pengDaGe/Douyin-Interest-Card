# tt.onInterestCardAuthorFollowStateChanged

监听兴趣卡落地页的作者关注状态变化，包括关注和取消关注。

## 能力信息

- 调用入口：`tt.onInterestCardAuthorFollowStateChanged`
- 调用形式：同步
- 能力分类：`follow`
- 最低基础库：`4.43.0.0`
- 是否需要用户授权：`"unknown"`
- 能力来源：当前 profile 的人工能力记录

## 使用前检查

- 前置条件：在兴趣卡落地页初始化时注册监听，页面卸载时用同一函数取消监听。
- 使用限制：导航栏关注成功，或从导航栏头像进入主页并返回时关注状态发生变化，均可收到事件。作品自己调用 followInterestCardAuthor 时通过该接口的回调接收结果。抖音 Android、iOS、鸿蒙最低版本为 41.6.0。用 tt.canIUse 确认注册和取消监听均可用后再注册。确认当前宿主不支持关注能力后，取消已注册的监听。

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function | 是 | - | - | 关注状态变化时执行的函数。 |
| `callback.args_0` | object | 是 | - | - | 作者关注状态变化事件。 |
| `callback.args_0.followed` | boolean | 是 | - | - | true 表示已关注，false 表示未关注。用该值更新页面状态。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```tsx
import Taro from '@tarojs/taro'
import { useEffect } from 'react'

type FollowStateChangedCallback = (event: { followed: boolean }) => void

declare const tt: {
  onInterestCardAuthorFollowStateChanged?: (callback: FollowStateChangedCallback) => void
  offInterestCardAuthorFollowStateChanged?: (callback: FollowStateChangedCallback) => void
} | undefined

export function useAuthorFollowStateChanged(
  onFollowStateChanged: FollowStateChangedCallback,
  enabled = true,
) {
  useEffect(() => {
    if (!enabled) return
    const ttRuntime = typeof tt === 'undefined' ? undefined : tt
    if (
      !Taro.canIUse?.('onInterestCardAuthorFollowStateChanged') ||
      !Taro.canIUse?.('offInterestCardAuthorFollowStateChanged') ||
      typeof ttRuntime?.onInterestCardAuthorFollowStateChanged !== 'function' ||
      typeof ttRuntime.offInterestCardAuthorFollowStateChanged !== 'function'
    ) return

    ttRuntime.onInterestCardAuthorFollowStateChanged(onFollowStateChanged)
    return () => ttRuntime.offInterestCardAuthorFollowStateChanged?.(onFollowStateChanged)
  }, [enabled, onFollowStateChanged])
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
