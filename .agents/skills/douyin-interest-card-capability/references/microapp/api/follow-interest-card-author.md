# tt.followInterestCardAuthor

在兴趣卡落地页通过唯一的关注按钮邀请玩家关注当前作品的作者。

## 能力信息

- 调用入口：`tt.followInterestCardAuthor`
- 调用形式：异步
- 能力分类：`follow`
- 最低基础库：`4.43.0.0`
- 是否需要用户授权：`"unknown"`
- 能力来源：当前 profile 的人工能力记录

## 使用前检查

- 前置条件：在兴趣卡落地页的用户点击回调中同步发起调用。
- 使用限制：每个兴趣卡落地页只允许设置一个关注按钮，同一时间只显示一个关注弹窗。由宿主识别作者。只接受可选的 success、fail、complete 回调。抖音 Android、iOS、鸿蒙最低版本为 41.6.0。用 tt.canIUse('followInterestCardAuthor') 探测版本兼容性。若宿主返回 10301，隐藏关注入口并保留原有玩法和进度。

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
| `followed` | boolean | 是 | - | - | 调用前是否已关注。true 表示调用前已关注，false 表示本次已完成关注。 |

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
| 10502 | user cancelled | 玩家关闭关注卡片 | - |
| 21101 | previous API call not finished yet | 上次关注尚未结束 | - |
| 21102 | following request failed | 关注失败 | - |
| 21105 | popup reaches limit | 真机宿主限制弹窗展示 | - |

## Taro 代码示例

关注和关注状态查询不可用时，在原入口附近给出提示。

- 抖音版本低于 41.6.0 时提示「请升级抖音至 41.6.0 或以上版本后使用关注功能」。
- 其他宿主提示「请使用抖音 41.6.0 或以上版本打开作品」。
- 已达到版本要求或无法确认原因时提示「当前无法使用关注功能」。

如果关注或查询返回 `10301`，通过 `onUnsupported` 更新页面共用的可用状态，隐藏关注和查询入口。已注册关注监听时，将[监听示例](on-interest-card-author-follow-state-changed.md)的 `enabled` 设为 `false` 来清理监听。保留已有关注状态、玩法和进度。

```tsx
import { Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useRef, useState } from 'react'

declare const tt: {
  followInterestCardAuthor?: (options?: {
    success?: (result: { errMsg: string; followed: boolean }) => void
    fail?: (error: { errMsg: string; errNo: number }) => void
    complete?: () => void
  }) => void
} | undefined

export function FollowAuthorButton({ onUnsupported }: { onUnsupported?: () => void }) {
  const [unsupported, setUnsupported] = useState(false)
  const pending = useRef(false)
  const ttRuntime = typeof tt === 'undefined' ? undefined : tt
  if (
    unsupported ||
    !Taro.canIUse?.('followInterestCardAuthor') ||
    typeof ttRuntime?.followInterestCardAuthor !== 'function'
  ) return null

  return (
    <Button onClick={() => {
      if (pending.current || !ttRuntime.followInterestCardAuthor) return
      pending.current = true
      ttRuntime.followInterestCardAuthor({
        success: ({ followed }) => console.log('followed', followed),
        fail: (error) => {
          console.error('followInterestCardAuthor', error)
          if (error.errNo === 10301) {
            setUnsupported(true)
            onUnsupported?.()
          }
        },
        complete: () => { pending.current = false },
      })
    }}>
      关注作者
    </Button>
  )
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
