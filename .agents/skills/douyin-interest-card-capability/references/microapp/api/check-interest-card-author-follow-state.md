# tt.checkInterestCardAuthorFollowState

在兴趣卡落地页查询玩家是否关注当前作品的作者。

## 能力信息

- 调用入口：`tt.checkInterestCardAuthorFollowState`
- 调用形式：异步
- 能力分类：`follow`
- 最低基础库：`4.43.0.0`
- 是否需要用户授权：`"unknown"`
- 能力来源：当前 profile 的人工能力记录

## 使用前检查

- 前置条件：在兴趣卡落地页的用户点击回调中同步发起调用。
- 使用限制：由宿主识别作者。只接受可选的 success、fail、complete 回调。抖音 Android、iOS、鸿蒙最低版本为 41.6.0。用 tt.canIUse('checkInterestCardAuthorFollowState') 探测版本兼容性。若宿主返回 10301，隐藏查询入口并保留已有关注状态。

## 参数

无。

## 返回值

无。

## 回调

### `success`

调用成功。

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `errMsg` | string | 是 | - | - | 接口调用结果信息。 |
| `hasFollowed` | boolean | 是 | - | - | 当前是否已关注。未登录时为 false。 |

### `fail`

调用失败。

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `errMsg` | string | 是 | - | - | 接口调用结果信息。 |
| `errNo` | number | 是 | - | - | 错误码。 |

### `complete`

调用结束。收到与 success 或 fail 相同的结果。

无。

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 21500 | must be invoked by user tap gesture | 调用不在用户点击回调的同步执行范围内 | - |
| 10301 | feature is not supported in app | 当前宿主或场景不支持 | - |
| 21100 | aweme uid is null | 作品缺少作者信息 | - |
| 21103 | awemeId not exist | 作者不存在 | - |
| 21106 | cannot follow yourself | 当前账号为作者本人 | - |
| 10103 | network unavailable | 网络不可用 | - |
| 10401 | internal error | 宿主内部错误 | - |

## Taro 代码示例

查询与关注共用[不可用提示和降级逻辑](follow-interest-card-author.md#taro-代码示例)。

```tsx
import { Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'

declare const tt: {
  checkInterestCardAuthorFollowState?: (options?: {
    success?: (result: { errMsg: string; hasFollowed: boolean }) => void
    fail?: (error: { errMsg: string; errNo: number }) => void
  }) => void
} | undefined

export function CheckAuthorFollowButton({ onUnsupported }: { onUnsupported?: () => void }) {
  const [unsupported, setUnsupported] = useState(false)
  const ttRuntime = typeof tt === 'undefined' ? undefined : tt
  if (
    unsupported ||
    !Taro.canIUse?.('checkInterestCardAuthorFollowState') ||
    typeof ttRuntime?.checkInterestCardAuthorFollowState !== 'function'
  ) return null

  return (
    <Button onClick={() => {
      ttRuntime.checkInterestCardAuthorFollowState?.({
        success: ({ hasFollowed }) => console.log('hasFollowed', hasFollowed),
        fail: (error) => {
          console.error('checkInterestCardAuthorFollowState', error)
          if (error.errNo === 10301) {
            setUnsupported(true)
            onUnsupported?.()
          }
        },
      })
    }}>
      查询关注状态
    </Button>
  )
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
