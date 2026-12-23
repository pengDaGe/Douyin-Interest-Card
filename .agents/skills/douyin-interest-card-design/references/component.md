# Component

这里只维护本 skill 已收录的内容组件参考。组件示例展示字段取舍、排列和交互反馈，放在 Layout 的 Body 中；不生成 `widget-root`、Header、Footer，也不负责 FMP。先按使用场景选一个参考，再按业务内容和主题重新组织，不把示例当成固定组件 API。

## 选型索引

| 组件 | 什么时候用 | 关键字段 | Taro 资产 |
| --- | --- | --- | --- |
| [商品列表](#商品列表) | 推荐或浏览商品，用户可打开详情 | 图片、名称、价格；按需补充说明 | [`product-list`](../assets/component/product-list/example.tsx) |
| [内容列表](#内容列表) | 文章、视频、笔记等作品流 | 封面、标题、摘要；按需补充作者或热度 | [`content-list`](../assets/component/content-list/example.tsx) |
| [地点列表](#地点列表) | 地点、门店或路线位置线索 | 封面、名称、距离、地址 | [`place-list`](../assets/component/place-list/example.tsx) |
| [指标](#指标) | 突出一个数值或比较一组指标 | 名称、数值、单位；趋势必须来自真实数据 | [`metrics`](../assets/component/metrics/example.tsx) |
| [标签](#标签) | 分类、属性标记、具象提示或轻量跳转 | 文案；按需使用图标、等级、动作箭头 | [`tag`](../assets/component/tag/example.tsx) |
| [标签栏](#标签栏) | 在同层级内容组之间切换 | 标签标题、选中标识；按需使用分割线、操作按钮和图标 | [`tab-bar`](../assets/component/tab-bar/example.tsx) |
| [按钮](#按钮) | 触发即时操作并改变页面状态或任务路径 | 动词文案；按需使用图标、等级和反馈状态 | [`button`](../assets/component/button/example.tsx) |
| [双主体对比](#双主体对比) | 比较两个主体，不包含投票行为 | 双方名称与图片；可选一行上下文 | [`comparison`](../assets/component/comparison/example.tsx) |
| [投票区](#投票区) | 让用户选择立场并查看票数反馈 | 2–4 个选项、选择态和结果反馈 | [`vote`](../assets/component/vote/example.tsx) |
| [时间线](#时间线) | 按先后顺序展示步骤或事件 | 标题、正文；按需补充图片 | [`timeline`](../assets/component/timeline/example.tsx) |

没有匹配项时，按业务需求做最小自定义内容。即使命中参考，也只保留有用的信息层级，不为了兼容示例字段增加无效标签、说明或 wrapper。整卡分区和组合见 [Layout 索引](layout.md)。

## 共用规则

- 每个组件只渲染自身语义区。参考示例的主次关系和交互反馈，但可按当前内容增删分组、重命名 class、改变排列。
- 示例是可运行的 Taro 参考，不是稳定 props 契约或完整业务页面。只实现当前业务需要的字段和状态，不先复制全集再隐藏。
- 图片使用已验证的真实业务素材，经工程资源映射接入；`DESIGN.md` 只记录素材 ID、映射位置和状态，不把本地生产路径直接用作线上图片地址。不要用占位图掩盖缺失素材。
- 列表默认先保证两项可读，再增加数量；长文案优先减少项数或隐藏可选字段，避免用额外 Flex wrapper 撑高。
- 组件外观消费 `system.md` 的语义 token，不继承示例中写死的透明白、固定彩色边框或固定选中色。默认、选中、结果和状态可以使用不同材质；边框可透明，反馈不必都靠描边表达。

## 商品列表

推荐或浏览商品。价格是主信息；简介、原价、标签和评价只保留对当前决策有帮助的部分。横向列表适合少量重点推荐，双列适合快速浏览；不要为了覆盖示例中的字段组合生成通用 `fields` 开关。

参考 [example.tsx](../assets/component/product-list/example.tsx) 和 [example.css](../assets/component/product-list/example.css)。

## 内容列表

展示文章、视频或笔记。标题和封面是主信息，摘要帮助判断内容；作者和热度只在有真实业务价值时出现。卡片空间不足时先减少附加信息，不做覆盖所有组合的通用组件。

参考 [example.tsx](../assets/component/content-list/example.tsx) 和 [example.css](../assets/component/content-list/example.css)。

## 地点列表

展示地点及位置线索。名称、封面、距离和地址组成最小信息；评分与标签按任务取舍。距离和地址可以同排或分行，由真实文案长度决定，不预设字段模式编号。

参考 [example.tsx](../assets/component/place-list/example.tsx) 和 [example.css](../assets/component/place-list/example.css)。

## 指标

突出单个数值，或以最多五项比较一组指标。单指标可配真实趋势，多指标用紧凑网格；不要同时强调多个最高层级数值。趋势图必须来自真实数据，不用装饰曲线冒充数据。

参考 [example.tsx](../assets/component/metrics/example.tsx) 和 [example.css](../assets/component/metrics/example.css)。

## 标签

分类或标记内容属性。填充标签、描边标签和动作标签均可选择无图标或有图标状态；有图标状态使用左侧地点 icon，20px 大标签图标为 14×14px，16px 中标签为 12×12px，14px 小标签不放置图标（OpenCard 端图标按 `system.md` 使用位图或省去，不直接写 SVG）。动作标签表示轻量跳转，必须带右箭头。单一区域内最多一个一级标签，也最多一个动作标签；同一区域内不要混用超过两个等级。

填充标签、描边标签和动作标签均保留 1-3 级。尺寸按信息层级选择（CSS 实现统一用 `px` / `vh`，禁用 Lynx 不支持的 `pt` 单位）：大标签高约 20px（`5.4vh`），文字 `12px`、行高 `16px`；中标签高约 16px（`4.35vh`），文字 `10px`、行高 `14px`，常用于注释区域高层级信息；小标签高约 14px（`3.8vh`），文字 `9px`、行高 `12px`，用于注释区域低层级信息。描边标签文字字重固定 regular，不额外加粗。

参考 [example.tsx](../assets/component/tag/example.tsx) 和 [example.css](../assets/component/tag/example.css)。

## 标签栏

在相关且同层级的内容组之间切换。最小结构为标签标题和选中标识；底部容器承载标签栏，分割线只在需要明确标题栏与内容层上下关系时出现，默认不展示。标签点击后应同步切换下方内容，不把标签栏当作筛选标签或普通按钮组使用。

通用一级标签栏位置固定，页面承载 2-5 项，面板可承载 2-6 项，各项等分容器宽度。通用二级标签栏用于更多分类，支持横向滑动，页面可承载 5+ 项，面板可承载 6+ 项；右侧操作按钮只在确有筛选、更多等功能时配置。导航标签栏用于页面或面板顶部，可带返回与更多操作。沉浸标签栏适用于个人页等内容贴屏幕边缘、没有页面 padding 的场景，可选仅文本或文本+图标。

选中项使用加粗文字和底部短线表达；深色底选中标识可使用黄色，浅色底使用深色。标签文案建议 2-4 个中文字符，数量较多时优先使用二级横滑，不压缩字号。单个区域不要同时放多个标签栏层级，避免和 Header、按钮或标签组件竞争导航语义。

参考 [example.tsx](../assets/component/tab-bar/example.tsx) 和 [example.css](../assets/component/tab-bar/example.css)。

## 按钮

触发即时操作。按钮文案使用动词或动词短语，单行展示，过长时用省略号；“确认”“提交”等通用动作不轻易加图标。一个语义模块内只能有一个一级按钮，左右不同级排列时优先级更高的按钮放右侧；三个按钮上下排列时，高级按钮在上方、低级按钮在下方。

方形按钮用于页面、面板、视图、区域和列表操作，参考高度 44/36/28/24px；胶囊按钮用于较小区域，参考高度 24px；文本按钮用于栏、列表或展示区小空间，参考字号 15/14/13/12px（CSS 统一使用 `px`，禁止写 `pt`）。非文本按钮参考圆角为 8px，按主题与实现单位适配，不把固定圆角盲换为 `vh`。图标默认放左侧用于加强功能识别，右侧只放指示箭头；仅图标按钮只用于 44/36px 方形按钮。按钮状态包括默认、按下、禁用和加载，按下用整体蒙层，禁用降低透明度，加载显示旋转图标。

参考 [example.tsx](../assets/component/button/example.tsx) 和 [example.css](../assets/component/button/example.css)。

## 双主体对比

比较两个主体，中心显示 VS 或等价分隔。名称与图片是主信息，可补一行时间、赛程等上下文；本身不处理投票。

参考 [example.tsx](../assets/component/comparison/example.tsx) 和 [example.css](../assets/component/comparison/example.css)。

## 投票区

承接 2–4 个选项的选择和反馈。投票后可按票数比例显示结果；图标、箭头和票数只在业务确有语义时添加。选项外观和反馈色按整卡主题适配，不把示例变体名暴露成业务接口。

参考 [example.tsx](../assets/component/vote/example.tsx) 和 [example.css](../assets/component/vote/example.css)。

## 时间线

按时间顺序展示步骤或事件。默认 3 项，可按需加图。长文案或较小内框先减少可选内容或分状态呈现，不删除需求必需步骤，也不靠增加嵌套容器解决；使用 widget.md 的小档与中档两档检查，不把单一示例槽高当作通用尺寸。

参考 [example.tsx](../assets/component/timeline/example.tsx) 和 [example.css](../assets/component/timeline/example.css)。
