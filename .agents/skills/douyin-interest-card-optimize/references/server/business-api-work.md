# 业务接口单请求工作量

准备生成或修改服务端业务接口，或检查范围内存在查询、推荐、排行榜、出题、出票、扣费、进度、存档等接口时适用。检查完整调用链及其直接共享资源，不只看 Feed 接口或当前报错接口。

沿用当前任务已加载的生产 Skill 根目录 `SKILL_DIR`，读取 `${SKILL_DIR}/references/common/business-api-performance.md`，按其中的开发规则、证据边界及收尾要求执行；不要用性能 Skill 的 `PERFORMANCE_SKILL_DIR` 覆盖 `SKILL_DIR`。两套生产 Skill 均维护该相对路径，规则只在生产 reference 中定义，本页不复制。

当前任务未加载生产 Skill 时，先按项目类型加载 `douyin-interest-card-generate` 或 `microapp-generate-skill`，确认其真实根目录；规则缺失或不可读时报告规则未能加载，不猜路径、不把缺失当作检查通过，也不为执行检查初始化项目。

开发前按实际功能读取；开发收尾按实际业务接口补查。检查或优化已有实现时，沿用 [检查与复验](../verification.md) 的业务影响和用户变更确认要求。源码只能支持工作量与实现风险判断，不能单凭 429、浏览器打开成功或项目验证通过证明线上根因与性能收益。
