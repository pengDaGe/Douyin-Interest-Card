# 创中兴趣卡落地页查询侧边栏活动并跳转

- Flow ID：`microapp-sidebar-navigation`
- 场景：`microapp`
- 产品：创中兴趣卡落地页
- 能力：`tt.getSidebarActivity`、`tt.navigateToScene`

按本 Flow 的 `capability_ids` 逐项检索，并读取检索结果返回的绝对 `detail`；不要按能力名拼接文件路径。

1. 调用 `tt.getSidebarActivity` 获取 `activityList`。
2. 列表为空时停止并展示无可用活动，不调用跳转。
3. 有活动时调用 `tt.navigateToScene({ scene: 'sidebar', activity: activityList[0] })`。
4. `code === 0` 记录成功，`code === 1` 按用户取消处理；对频繁调用错误做节流。

本流程只查询并跳转，不调用复访营销的 `bind` 或 `receive`。
