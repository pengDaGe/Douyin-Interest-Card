# 创中兴趣卡落地页实名认证活体检测

- Flow ID：`microapp-facial-recognition`
- 场景：`microapp`
- 产品：创中兴趣卡落地页
- 客户端能力：`tt.startFacialRecognitionVerify`

按本 Flow 的 `capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；不要按能力名拼接文件路径。

1. 服务端调用 `/api/apps/facial_recognition/v3/get_ticket`；`scene`、身份信息、`open_id` 和用户 token 必须匹配。
2. 落地页用返回的 `ticket`、同一 `scene` 和正确 `certAppId` 调用 `tt.startFacialRecognitionVerify`。
3. 成功后把 `verifyResult` 与 ticket 回传服务端，由服务端调用 `/v3/get_res` 获取 `flow_data`。
4. 服务端按阈值处理 `score`；媒体链接 5 分钟失效，结果最多重拉 3 次。

用户拒绝或取消按取消处理；限流、票据过期、二要素不匹配和宿主不支持分别提示。该能力需真机验证。
