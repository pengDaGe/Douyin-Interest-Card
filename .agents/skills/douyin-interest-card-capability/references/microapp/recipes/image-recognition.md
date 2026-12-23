# 创中兴趣卡落地页图片识别

- Flow ID：`microapp-image-recognition`
- 场景：`microapp`
- 产品：仅创中兴趣卡落地页
- 能力：`tt.chooseImage`、`tt.getFileSystemManager`、`tt.FileSystemManager.readFile`、`tt.request`；可选 `tt.compressImage`

按本 Flow 的 `capability_ids` 和 `optional_capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；不要按能力名拼接文件路径。本 Flow 不适用于 OpenCard；“以图搜索抖音内容”应改用 `searchVision`。

1. 落地页调用 `tt.chooseImage`，处理取消、空路径、格式和大小限制。
2. 超过业务限制时先调用 `tt.compressImage`。
3. 通过 `tt.getFileSystemManager` 获取实例，用 `tt.FileSystemManager.readFile` 以 Base64 读取；不要重复添加 data URL 前缀。
4. 通过项目 Network 封装调用业务服务端；上传与识别期间禁用重复提交，日志不得输出 Base64 原文。
5. 服务端校验请求体、解码后大小和文件签名，再调用支持图像输入的多模态模型；模型结果必须结构化校验。

验收用户取消、非法或过大图片、模型无权限、超时、非法模型输出和正常识别。
