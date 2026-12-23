# 获取用户认证信息（getUserCertLabelsInfo）

本页保留接口信息，用于说明卡片调用限制。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`getUserCertLabelsInfo`
- 能力分类：账号
- 接口授权类型：需要用户授权
- 服务域：开放域
- 能力 key：`dy.open.user.cert.labels_info`
- scope：`user.cert.labels_info`
- 卡片支持：不支持
- 底层接口：`GET /dy_open_api/v1/user/cert_labels_info/`
- 接口记录：[OpenAPI 使用规范](../../common/openapi/guide.md#当前支持的-openapi-清单)

## 使用限制

OpenCard 不支持用户授权；该接口需要用户授权获取 token，卡片不可使用。

`user.cert.labels_info` 不属于封闭域已支持的免授权能力。保留接口记录用于识别限制，不生成能力申报、授权、凭证换取或调用代码。

## 入参

`open_id: string`

## 返回值

`CertLabelInfo?: { LabelStyle?: 0 | 3 | 5 | 7, LabelText?: string }`
