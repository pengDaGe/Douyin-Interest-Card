# 创中兴趣卡落地页侧边栏复访营销活动

- Flow ID：`microapp-scene-activity`
- 场景：`microapp`
- 产品：创中兴趣卡落地页
- 能力：`tt.createSceneActivityContext`

按本 Flow 的 `capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；不要按能力名拼接文件路径。

1. 确认控制台活动选择“小程序内组件调用”和“自定义样式”，再创建 SceneActivityContext。
2. 注册 `on` 监听，处理 `bind`、`receive`、`autoReceive`、`toUse` 和 `welfareId`。
3. 非侧边栏场景：`checkScene({ scene: 'bind' })` 通过后调用 `bind`；绑定成功后才允许 `jump`。
4. 侧边栏场景：`checkScene({ scene: 'receive' })` 通过后调用 `receive`。

不要与 `tt.getSidebarActivity` 查询跳转流程混用。开发者工具不支持，需真机线上验证。
