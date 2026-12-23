# 创中兴趣卡落地页用户授权与用户态 OpenAPI

- Flow ID：`microapp-user-openapi-auth`
- 场景：`microapp`
- 产品：创中兴趣卡落地页
- 前置能力：`tt.showDouyinOpenAuth`
- 适用目标：`constraints.authorization_entry` 为 `tt.showDouyinOpenAuth`，且 `constraints.miniapp_auth.supported` 为 `true` 的 OpenAPI

按本 Flow 的 `capability_ids` 和当前命中的 OpenAPI 逐项检索，读取各自返回的绝对 `detail`；授权规则读取 `${SKILL_DIR}/references/common/openapi/guide.md`。不要按环境、能力名或文件名拼接路径。

## 前置配置

- 开放平台已申请原子详情中 `constraints.scope` 对应的能力，并按官网要求完成隐私协议声明。
- `constraints.scope` 是该接口要求的权限；只有 `constraints.miniapp_auth.supported` 为 `true` 时，才可将它传入 `scopeList`。
- `constraints.miniapp_auth.supported` 为 `false` 时不进入本 Flow，不生成 `tt.showDouyinOpenAuth` 调用。
- 服务端必须配置 `APP_ID`、`APP_ID_SECRET`，分别作为 `getUserAccessToken` 的 `client_key`、`client_secret`；缺失时直接返回“服务端缺少应用凭证配置”。

## 调用顺序

1. 汇总实际会调用的全部用户态 OpenAPI，并逐项读取原子详情中的 `miniapp_auth`；任一能力为不支持时停止生成并说明限制，不能丢掉该能力的 scope 后继续。
2. 只合并 `miniapp_auth.scene` 相同的 scope，去重后单次最多 3 个；不同场景拆成独立的用户触发授权动作。
3. 落地页用户点击后调用 `tt.showDouyinOpenAuth({ scopeList })`，其中 `scopeList` 仅来自 `scope`。
4. 确认 `grantPermissions` 覆盖本次 `scopeList`，把一次性 `ticket` 作为 `code` 立即传给服务端。
5. 服务端调用 `getUserAccessToken`，检查 `error_code`，按用户保存 `open_id`、`access_token`、`refresh_token` 和过期时间。
6. 服务端调用命中的 OpenAPI，并通过 `CallOptions.accessToken` 传入该用户的 `access_token`；每个实际调用的用户态 OpenAPI 都必须有对应授权覆盖。
7. token 临近过期时刷新；刷新失败或 refresh token 失效时重新授权。

`showDouyinOpenAuth:fail api scope is not declared in the privacy agreement` 表示隐私协议未声明或配置尚未生效；用户取消时停止换 token。日志不得输出票据、凭证或 token。
