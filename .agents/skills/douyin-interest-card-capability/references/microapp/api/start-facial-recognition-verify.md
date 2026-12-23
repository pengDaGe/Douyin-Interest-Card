# tt.startFacialRecognitionVerify

"提供人脸识别、实名认证的方法
【对外】抖音小程序实名认证活体检测接入SOP"

## 能力信息

- 调用入口：`tt.startFacialRecognitionVerify`
- 调用形式：异步
- 能力分类：`unknown`
- 最低基础库：`2.52.0`
- 是否需要用户授权：`"unknown"`
- 能力来源：当前 profile 的人工能力记录

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## 使用限制

- 仅抖音 / 抖音极速版 22.4+ 支持。完整流程是服务端 `get_ticket` → 端上活体检测 → 服务端 `get_res`。
- 需先开通身份认证服务、申请 `scene`，并在开发者平台启用敏感数据加解密。服务端调用 `get_ticket` 时传入 `app_id`、`open_id`、`access_token`、`scene`、`aid`、`identity_code`、`identity_name` 和 `encryption_info`；姓名与身份证不匹配时不能进入端上步骤。`ticket` 有效期 30 天，端上 `scene` 必须与签票时一致。
- `certAppId`：抖音 `1128`，抖音极速版 `2329`。成功返回的 `verifyResult` 即 `auth_ticket`，必须与 `ticket` 一起交给服务端调用 `get_res`；结果中的 `user_video`、`user_image` 链接 5 分钟失效，最多重拉 3 次，`score` 需结合 `threshold1/2/3` 判断。
- `10200`、`10208`、`21108` 按用户拒绝或取消处理；`10104` 表示单用户单日 15 次限流；`21101` 扣费失败、`21106` 二要素不匹配、`21107` / `21113` 认证未通过、`21111` 超时、`21112` 未成年人、`10301` 宿主不支持。
- 只有签发 ticket 后真正触发数据源比对才计费。

## Taro 代码示例

来源：[抖音开放平台开发者平台](https://developer.open-douyin.com/console)

当前官网已无公开详情页；本节迁移自旧版已验证能力说明。

```ts
const ttRuntime: DouyinMiniProgramRuntime | undefined =
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  typeof tt !== 'undefined' ? tt : undefined

export function startFacialVerify(ticket: string) {
  ttRuntime?.startFacialRecognitionVerify?.({
    ticket,
    scene: 'microapp_xxx',
    certAppId: '1128',
    success: ({ verifyResult }) => {
      console.log('facial verify success')
      reportAuthResult(verifyResult)
    },
    fail: (error) => {
      if ([10200, 10208, 21108].includes(error?.errNo)) return
      console.error('startFacialRecognitionVerify fail', error)
    },
  })
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
