# tt.offInterestCardAuthorFollowStateChanged

取消监听兴趣卡落地页的作者关注状态变化，包括关注和取消关注。

## 能力信息

- 调用入口：`tt.offInterestCardAuthorFollowStateChanged`
- 调用形式：同步
- 能力分类：`follow`
- 最低基础库：`4.43.0.0`
- 是否需要用户授权：`"unknown"`
- 能力来源：当前 profile 的人工能力记录

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `callback` | function | 是 | - | - | 注册 tt.onInterestCardAuthorFollowStateChanged 时传入的同一个函数。 |

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

```ts
type FollowStateChangedCallback = (event: { followed: boolean }) => void

declare const tt: {
  offInterestCardAuthorFollowStateChanged?: (callback: FollowStateChangedCallback) => void
} | undefined

export function stopWatchingAuthorFollowStateChanged(callback: FollowStateChangedCallback) {
  const ttRuntime = typeof tt === 'undefined' ? undefined : tt
  ttRuntime?.offInterestCardAuthorFollowStateChanged?.(callback)
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
