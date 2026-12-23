# tt.showDouyinOpenAuth

提供小程序获取抖音权限的能力，展示出抖音权限授权弹窗。在使用接口前，除创建粉丝群，其他Scope需要小程序拥有者前往「 抖音开放平台控制台 」> 应用详情 > 「 能力 」>「 用户数据能力 」>「 抖音账号数据 」页面申请开通小程序需要的权限。

## 能力信息

- 调用入口：`tt.showDouyinOpenAuth`
- 调用形式：异步
- 能力分类：`open-interface/authorization`
- 最低基础库：`1.93.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/open-interface/authorization/tt-show-douyin-open-auth

## 参数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `scopes` | object | 是 | - | 1.93.0 | 需要获取权限的信息。scopes是旧版本参数，目前兼容该字段传入，不推荐使用 |
| `scopeList` | array | 是 | - | 3.5.0 | 推荐使用该参数，需要获取权限列表，若使用该参数则无需再传入scopes参数。二者同时传入时scopeList优先生效，详情见下方 scope说明 |

## 返回值

无。

## 回调

### `success`

调用成功时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.93.0 | object 类型，属性如下： |
| `res.errMsg` | string | 未标注 | - | 1.93.0 | 回调信息 |
| `res.ticket` | string | 未标注 | - | 1.93.0 | 请求授权返回的票据，详情见 ticket 说明 |
| `res.grantPermissions` | array | 未标注 | - | 1.93.0 | 用户授权的权限 |

### `fail`

调用失败时的回调函数

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `res` | object | 未标注 | - | 1.93.0 | object 类型，属性如下： |
| `res.errNo` | number | 未标注 | - | 1.93.0 | 错误码 |
| `res.errMsg` | string | 未标注 | - | 1.93.0 | 错误信息 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 117499 | scopes is empty | scopes 字段没传或空数组 | - |
| 117401 | login fail onLoginFail failReason:login fail background | 未登录或登录时不在前台 | - |
| 117487 | feature is not supported in app | 没有实现协议时 | - |
| 117479 | api scope is not declared in the privacy agreement | 开启校验且当前 scope 在后台未配置的情况下 | - |
| 117490 | auth deny | 用户手动拒绝授权 | - |
| 117404 | request auth ticket fail % | 请求授权票据失败 | - |
| 117402 | request auth code fail , msg = %@, code = %ld | 授权融合需求后，除了“取消”的所有错误都使用这个，再细分的授权错误码见 errMsg 里的 code | - |
| 117403 | request auth scope info fail %s | 请求授权权限信息失败 | - |
| 117405 | no usage scope | 没有可用的授权权限（开发者申请授权的权限全部没有被开通权限） | - |
| 117487 | don't support openPlatform auth | 没有实现协议时 | - |

## 使用限制

- 仅抖音宿主可用；调用前需在开放平台申请并开通对应 scope。
- 推荐使用 `scopeList`；旧参数 `scopes` 的类型为 `Record<string, 2>`，两者同时传入时 `scopeList` 优先。
- 单次最多传 3 个同场景 scope；默认支持增量授权。
- 增量授权默认开启，不需要额外传入 `incremental_authorization`。
- scope 审批与隐私协议声明是两个独立前置条件；涉及隐私 scope 时需同时完成下方配置。
- `ticket` 必须交给持有 APP Secret 的服务端换取 `access_token`，禁止在端上换取。用户取消需单独处理。
- 常见失败：`10201` 隐私授权拒绝、`10202` 隐私协议缺少声明、`10301` 宿主不支持、`20000` scope 为空、`21100` 登录失败、`21101` 获取权限票据失败、`21102` 获取权限信息失败、`21103` 获取授权码失败、`21104` 无可用权限、`21105` 用户取消、`21106` 超过 3 个 scope、`21107` scope 不符合规则。

## scopeList / scopes 参数说明

`scopeList` 与 `scopes` 二选一。新接入使用 `scopeList`；同一次调用只能选择一个场景，且最多传 3 个已审批开通的 scope。

| 场景 | 支持的 scope |
| --- | --- |
| `get_douyin_account_data` | `data.external.user`、`ma.user.data`、`follower.count`、`user_unique_info` |
| `get_douyin_video_data` | `video.data.bind`、`data.external.item`、`item.comment`、`ma.item.data`、`ma.item.comment`、`ma.video.bind` |
| `get_douyin_behavior_data` | `task.video.user_verification`、`task.live.user_verification`、`ma.task.video_user_verification`、`ma.task.live_user_verification`、`apps.task.writeoff_video`、`apps.task.writeoff_live`、`live.status`、`video.behavior`、`live.behavior`、`apps.union_auth.credit_scene`、`open.business.task_verify`、`open.business.ugc_task_verify` |
| `get_real_name_data` | `user.certification.account`、`ma.user.certification.account` |
| `help_create_douyin_service` | `live.anchor.booking`、`ma.live.booking_bc`、`im.group_fans.create_list` |
| `authorize_private_message` | `im.authorize_message.admin` |
| `temp_type_7` | `video.data.offline`、`live.room.offline`、`video.data.realtime`、`live.room.countlist` |
| `lark` | `live.subscribe.check`、`live.subscribe.publish` |
| `vibecoding` | `user.info.mobile_hash`、`ma.user.data`、`user.cert.labels_info`、`aweme.video.pack`、`live.room.base.realtime`、`fans.check`、`friend.list`、`data.external.fans_source`、`fans.data`、`fans.data.bind`、`data.external.fans_favourite`、`im.group_fans.create_list`、`douyin_comment_read`、`music.collection.list`、`open.business.task_verify`、`open.business.task_manage` |

小程序授权支持范围按平台实际配置维护。生成 OpenAPI 授权调用时读取原子详情的 `constraints.scope`；该 scope 在支持清单中即可用于小程序授权，不因公开能力页只列移动/网站应用而排除。

旧参数 `scopes` 为 `Record<string, 2>`：key 使用上表 scope，value 只支持 `2`（非必选、默认不选中）；`0`、`1` 当前不支持。

## 隐私协议配置

调用前需在小程序控制台的「用户隐私保护协议」中声明实际使用的信息类型：

| 涉及的 scope | 必须声明的信息类型 |
| --- | --- |
| `ma.user.data`、`ma.item.data`、`ma.item.comment`、`ma.video.bind` | 抖音账号数据 |
| `user.certification.account` | 钱包实名认证 |

未声明时会失败并返回 `showDouyinOpenAuth:fail api scope is not declared in the privacy agreement`。补齐隐私协议后需等待几分钟生效，再重新发起授权。

## Taro 代码示例

来源：[抖音开放平台官方示例](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.150&codes_select=js,ttml,ttss&entry=pages/API/tt-show-douyin-open-auth)

```ts
const ttRuntime: DouyinMiniProgramRuntime | undefined =
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  typeof tt !== 'undefined' ? tt : undefined

export function requestDouyinOpenAuth() {
  ttRuntime?.showDouyinOpenAuth?.({
    // 使用这些 scope 前，隐私协议需声明“抖音账号数据”。
    scopeList: ['ma.item.data', 'ma.item.comment'],
    success: ({ ticket, grantPermissions }) => {
      console.log('showDouyinOpenAuth success', grantPermissions)
      // 将 ticket 交给服务端换取 access_token。
      reportDouyinOpenAuth({ ticket, grantPermissions })
    },
    fail: (error) => {
      if (error?.errNo === 21105) return
      const normalizedErrMsg = String(error?.errMsg ?? '')
        .replace(/\s+/g, '')
        .toLowerCase()
      if (
        error?.errNo === 10202 ||
        error?.errNo === 117479 ||
        normalizedErrMsg.includes('apiscopeisnotdeclaredintheprivacyagreement')
      ) {
        console.error('当前 scope 未在隐私协议中声明，请补充对应信息类型并等待几分钟生效', error)
        return
      }
      console.error('showDouyinOpenAuth fail', error)
    },
  })
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
