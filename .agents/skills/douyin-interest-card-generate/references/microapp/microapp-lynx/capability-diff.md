# Lynx 落地页能力限制与等价实现

本文件维护 AI 工坊的产品限制与 Taro 生成适配；组件、API、框架和 CSS 的支持事实按采用的上游快照判断。业务准入沿用上游主 Prompt。本文适用于主应用落地页，Feed Widget 沿用 OpenCard 入口及其能力限制。

## 能力事实与读取入口

采用版本与文件摘要见 [manifest](upstream/manifest.json)。实现前按本页涉及的能力读取对应文档，逐项核对属性、事件、调用形式和版本条件；本文件的适配场景不能替代这些检查。

| 涉及能力 | 采用的能力依据 |
| --- | --- |
| 组件、属性与事件，包括输入、选择器、轮播、复选组、图片和视频 | [组件差异](upstream/references/component_diff.md#support-matrix) |
| 平台 API、Canvas context 与绘图方法 | [API 差异](upstream/references/api_diff.md) |
| 页面、生命周期、自定义组件、实例方法、关系与观察器 | [框架差异](upstream/references/framework_diff.md) |
| 布局、滚动、尺寸、选择器与样式 | [CSS 差异与替代实现](upstream/references/css_diff.md)、[生成约束](upstream/references/generation-constraints.md) |
| Taro 组件映射、属性透传、第三方依赖与编译产物 | [第三方框架差异](upstream/references/third_party_framework_diff.md) |
| 未列出差异的已知抖音小程序能力 | [兼容性模型](upstream/references/compatibility-model.md) |

支持事实与工坊生成要求须同时满足。工坊可以收窄生成范围，不能将上游禁用项声明为可用；疑似上游错误保留待核验状态，由能力维护方修正并重新采纳。

## 工坊生成要求

- `map` 与实时 `camera` 取景不在本方案生成。仅展示地址时可以使用地址卡片；地图选点、提交坐标或实时拍摄等必需动作不能用文字或相册选图冒充。缺少等价方案时说明具体受限动作。
- Canvas 配置与初始化按 [接入说明](canvas-compatibility.md) 实现；具体组件属性、事件和绘图 API 按采用的能力差异核验。
- renderer 与版本配置按 [上游工坊生成约定](upstream/references/workshop-generation.md) 和 [工程规则](workshop-workflow.md) 执行。保留已有工程的实际 renderer 与显式版本配置；新建工程不设置 `renderOptions.lynx.minSDKVersion`，不因能力适配自动切换 renderer 或抬高版本门槛。

## Taro 生成适配

以下说明如何在工坊工程内保留需求语义；具体支持项仍按上面的能力依据选择。

| 场景 | 生成与复核要求 |
| --- | --- |
| 页面导航 | 用 `View` / `Button` 的 Taro `onClick` 与对应导航 API 保留 URL/query、返回栈、delta、禁用态和防重复点击；原生 TTML 事件名不直接作为 Taro 属性。 |
| 输入与表单 | 按上游 Forms 选择受支持的属性和 placeholder 样式。Textarea 使用显式高度与 padding；受控输入按需求做截断和校验，保留确认/提交语义。键盘与 IME 时序按下方补充风险处理。 |
| Picker 与多列选择 | 按上游 Forms 选择支持的模式和子节点结构，列内容使用数据驱动；只有需求仅关心最终值时才用最终 change 代替连续更新。 |
| Swiper 与自由滚动 | 逐项轮播或吸附与连续自由滚动分别实现，转换组件时保留事件和交互语义。自由滚动按 [常用结构](ui-patterns.md#页面主内容滚动与横向列表) 与 [滚动检查](workshop-workflow.md#检查与交付) 设置视口、父级尺寸、方向及横向 Flex 内容；程序化定位使用唯一 id。 |
| CheckboxGroup | 按 [上游 Forms](upstream/references/component_diff.md#forms) 将多层复选组扁平化为单层组，显式维护并传递各组的选中值，复核多行布局与选中联动。 |
| Image | 按上游 Media 选择 mode 与属性，并保证明确尺寸。PNG、JPEG、WebP 等位图继续用 `Image`。SVG 使用下一行的 `Svg`。监听 onLoad 与切换 src 按 [图片加载规则](../../lynx/shared-rules.md#图片加载与异步更新) 执行。 |
| Svg | 从 `@open-dy/vibecoding-sdk-taro/components/svg` 导入 `Svg`。文件路径、导入的 SVG 资源或 SVG data URI 传 `src`，原始 SVG 字符串传 `content`，二选一。用 `style` 明确宽高。Lucide 图标直接按原 API 使用。旧项目先核对已安装 SDK 是否导出此入口，缺少支持时使用本地 PNG。 |
| RichText | 按上游 Basic content 处理样式与实例数量；Taro `className` 会映射为原生 class，类名样式移至外层 `View`，内容样式按支持的 nodes/inline style 表达。 |
| Video | 按上游 Media 核对具体属性和事件限制，保留播放状态与业务语义；命中待验证设备差异时记录验证范围。 |
| 事件几何、页面滚动与动画 | 按组件、API、框架差异选择替代实现：显式节点测量、滚动容器事件/定位属性、CSS transition/keyframes。保留原动作的目标、时序及返回结果，不能只删除不支持的调用。 |
| Button 与文字对齐 | 按 [Button 与点击项](ui-patterns.md#button-与点击项) 处理默认边框；保留表单与 openType 语义。自定义图文点击区由 View 承接布局与点击，内层 Text 承接文字；不依赖 Text 自身 Flex 对齐内部字形，也不扩大为所有非容器组件禁用 Flex。 |

替代方案无法保留明确需求或核心功能时，按 [能力判断](capability-handling.md) 说明受限动作，保持当前 renderer。

## 补充风险来源

输入、轮播、嵌套 checkbox 与动态图片的补充风险来自 [AI 工坊能力评估资料](https://bytedance.larkoffice.com/docx/P2w1dHC94olH67xibAzcBykznyc)，本清单核对版本为 revision `1024`（2026-10-29 读取），对应 `input / textarea`、`swiper / swiper-item`、`checkbox-group / checkbox`、`image` 条目。

资料中的 `placeholder-style`、动态 maxLength、数字键盘/IME、轮播事件字段与动态 src 更新建议尚未绑定统一的客户端、基础库及系统版本。命中时核对目标版本并记录实际验证范围；需要主动收起键盘时使用项目公开的 Taro API 并验证时序。未经验证的建议不覆盖已采用快照，也不自动成为新的禁用规则。多层复选组的结构要求按上游 Forms 和本文适配执行。

外部资料仅用于来源追溯，生成时读取随包采用的快照与工坊规则。PC 预览、静态检查和真机结果分别记录；没有设备时保留目标端未验证状态。
