# 优化项索引

本表是性能 Skill 到具体 reference 的路由，路径相对于本目录。表中条件用于选择需要读取的规则，不是性能问题成立的判定结论：

- **开发时读取条件**：准备新增或修改相关实现时，用于决定开发时需要读取哪些 reference。
- **检查时适用条件**：进行性能检查时，用于判断当前工程是否需要按该 reference 继续核查。符合条件或无法明确排除时均需读取；读取后再按 reference 的证据要求判断是否存在问题。

| 优化项与内容摘要 | 开发时读取条件 | 检查时适用条件 | Reference |
| --- | --- | --- | --- |
| 图片体积过大，按实际展示需求调整像素尺寸或编码质量（本优化项不包括卡片背景图） | 生成小图标，或准备接入 AI 生图、用户上传素材 | 卡工程引用了图片。优先复核实际加载体积超过 100 KB 的单张图片 | [images/oversized-images.md](images/oversized-images.md) |
| 图片 Base64 内联：静态图片的引用、内联判定及外置处理 | 准备引入或修改静态图片及其引用方式 | 卡工程使用静态图片，或产物中发现图片内联内容；无法明确排除时也需读取核查 | [startup/inline-images.md](startup/inline-images.md) |
| 多图轮播与长列表图片按需挂载：控制大数量滑动项并发挂图、首屏带宽竞争与大面积主图加载顺序 | 准备使用 `<Swiper>`、横向画廊、多图图鉴或叠加多层大图展示首屏内容 | 卡工程使用 `<Swiper>` 或多图文列表（尤其项数较多时），或首屏同时挂载多层大面积图片 | [images/swiper-lazy-images.md](images/swiper-lazy-images.md) |
| 首屏非必要工作：识别并删除或延后首屏呈现前不必执行的耗时工作 | 准备在首屏呈现前的启动阶段引入或修改同步耗时任务、首屏必须等待或会与首屏争抢资源的异步任务、仅供首屏后使用的数据提前请求与缓存、媒体预热或非当前视图工作 | 首屏呈现前的启动路径中存在上述任一类工作 | [startup/non-essential-work.md](startup/non-essential-work.md) |
| 首屏预取数据消费：核对宿主已注入的数据是否进入关键首屏渲染链路，以及后续更新和失效回退是否保持正确 | 开发或修改宿主注入数据、CardData 初始化、启动阶段数据校验或后续刷新 | 兴趣卡存在宿主注入数据、启动读请求或网络兜底；无法确认注入数据是否及时进入关键首屏渲染链路时也需读取核查 | [startup/prefetched-card-data.md](startup/prefetched-card-data.md) |
| 首屏渲染稳定性与持续重排控制：消除主视觉延迟淡入、根组件高频重渲染、动态 `key` 重建节点、无交互自动切图、布局属性位移动画及后台定时器空转 | 接入首屏主图，或准备在首屏添加入场动效、实时计数/打字机、定时轮播/翻面、循环位移动画或页面定时器 | 卡面有首屏主图，或首屏存在 `opacity: 0` 延迟动画、高频 `setInterval`/`setTimeout` 状态更新、动态 `key` 切换主视觉节点、布局属性位移动画或缺少隐藏暂停清理的定时器 | [rendering/first-screen-lcp-stability.md](rendering/first-screen-lcp-stability.md) |
| Canvas 与 3D 首屏呈现与首包收敛：保障纯 Canvas 卡首屏轻量标准视图可见性、收敛 WebGL 探测长超时阻塞与首包大体积模型数据 | 准备构建以 2D `<Canvas>` 或 WebGL/3D 为主视觉的兴趣卡首屏，或引入大体积静态模型配置 | 兴趣卡首屏以 `<Canvas>` 为主视觉、存在 WebGL 探测降级链路，或在首包静态导入大体积 3D 模型/配置数据 | [rendering/canvas-first-screen.md](rendering/canvas-first-screen.md) |
| 业务接口单请求工作量：完整调用链中的有界查询、数据复用、同步计算、存档写入、事务和共享资源 | 准备生成或修改服务端业务接口及其 Service、Repository、Helper 或客户端触发方式 | 检查范围内存在业务接口或共享数据访问；不能明确排除其直接影响时继续核查，不限于 `/api/dy_card/data` | [server/business-api-work.md](server/business-api-work.md) |

## 使用方式

- 开发时按准备实现的功能匹配条目，渐进式读取相关 reference。
- 检查时遍历全部条目，逐项判断适用性；不适用须有依据，无法明确排除的条目继续读取核查。所有条目适用时就全部检查，不以按需加载为由漏检。
- 开发收尾也需按上述检查方式遍历索引：首次开发覆盖本次生成的完整兴趣卡，后续迭代限定于本轮改动及其直接影响范围；具体步骤见 [verification.md](verification.md) 的「开发收尾复核」。
- 检查顺序、状态与统一复验见 [verification.md](verification.md)，对外表达见 [creator-language.md](creator-language.md)。详细判定和修复规则只在对应优化项中维护。

## 扩展与维护

新增优化项时，在对应类别目录新增独立 reference，补充本表路由和 `evals/` 下的 Agent 行为用例，不逐项修改生产 Skill 的通用入口。已有规则在原路径维护，适用条件变化时同步更新索引与用例。

各优化项按需要说明适用范围、判断依据及修复验证要求，不要求固定章节结构。特殊前置条件与验证方式写在该 reference 中；各项共用 verification 的检查与统一复验步骤。
