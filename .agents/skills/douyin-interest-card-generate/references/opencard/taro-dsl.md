# 兴趣卡 Taro DSL 输出约束

本 reference 约束兴趣卡页面和组件的 TSX / Taro DSL 输出层。它解决“生成什么节点、如何表达结构与状态、事件怎么写”的问题。视觉 class / CSS 值以目标工程 `DESIGN.md` 为准。运行时 Taro API 与 `useCardTaro` 读取 `douyin-interest-card-capability` Skill 的 `references/opencard/runtime.md`，组件白名单读取 `${SKILL_DIR}/references/opencard/components.md`，Lynx CSS 能力表读取 `${SKILL_DIR}/references/opencard/rendering.md`。

## 重要性

Taro DSL 是兴趣卡 UI 生成的结构规范，优先级高于样式和渲染兼容。原因是：

- DSL 输出错误会直接导致编译失败、运行时空白、目标端无法识别节点，后续 CSS 调整无法修复。
- 兴趣卡不允许为了套用 Web 写法而退回 HTML DOM、原生 SVG 标签或 Tailwind utility。
- 组件必须是 OpenCard 白名单内的 Taro 组件；具体组件和属性边界由 `components.md` 维护。
- Lynx/CSS 渲染 reference 只决定样式属性如何写，不决定是否可以生成非 Taro 节点。
- Actual FMP 标记是首屏 TSX 输出的一部分，归入本 reference 约束。

## 优先级

| 优先级 | 约束 | 说明 |
| --- | --- | --- |
| P0 | 兴趣卡场景边界 | 目标目录、初始化、命令和写入范围以 `opencard.md` 为准 |
| P1 | 本 reference | 页面/组件 TSX 输出必须满足 Taro DSL 规范 |
| P1.5 | `components.md` | 组件白名单、禁用属性、图片资源与 `Canvas` 差异 |
| P1.6 | `runtime.md` | Taro 运行时 API 白名单分层、`useCardTaro` 支持 |
| P2 | `rendering.md` | 在合法 Taro DSL 节点上写 Lynx 能用的 CSS；视觉值来自 `DESIGN.md` |
| P3 | `common/fullstack.md` | 复用网络、服务端、工具调用等公共规则 |
| P4 | 业务 reference | 只补充业务字段、文案和接口语义 |

冲突时按优先级处理：不能为了 P2 的 CSS 便利引入 HTML 标签、伪元素生成内容、原生 SVG 标签或 SVG 图片资产；需要额外视觉结构时，用 P1 允许的 Taro 真实节点承载。

## 读取时机

- 新增或修改 `opencard/src/pages/**/*.tsx`。
- 新增或修改 `opencard/src/components/**/*.tsx`。
- 从 Web/React 代码迁移到兴趣卡。
- review 兴趣卡生成代码是否符合目标端输出能力。
- 工程 `cardType=post` 时，先读取 `${SKILL_DIR}/references/common/post-card-differences.md`。
- 涉及组件导入、组件属性、图片资源或 `Canvas` 时，同时读取 `${SKILL_DIR}/references/opencard/components.md`。
- 涉及 `@tarojs/taro` API、`useCardTaro` 或运行时实例能力时，同时读取 `runtime.md`。

纯服务端、纯脚本、纯配置变更可不读本文件。

## 输出形态

- 页面和组件使用 React Functional Components + TypeScript。
- 页面默认导出组件，页面入口优先为 `opencard/src/pages/index/index.tsx`。
- **禁止**创建 `opencard/src/app.ts`（及 `app.tsx` / `app.js` / `app.jsx`）。
- 业务组件统一从标准 Taro 入口 `@tarojs/components` 导入实际使用的 Taro 组件；OpenCard 会在架构层完成组件白名单、TT 构建适配和模板裁剪。
- 组件白名单、禁用属性、图片资源限制、Canvas 页面配置和 `__lynx_timing_flag` 类型边界读取 `${SKILL_DIR}/references/opencard/components.md`。
- TSX 节点使用 Taro 标准组件，不输出浏览器 HTML 标签。
- 图片资源使用 PNG、JPG、WebP 等位图格式；SVG 图标或插图先转换为位图。
- Actual FMP 标记必须使用 `__lynx_timing_flag` 完成，具体支持组件以 `components.md` 为准。
- 静态样式通过语义化 `className` 连接 CSS 文件；不要输出 Tailwind utility class。
- 状态样式优先通过状态 class 切换表达，如 `className={active ? "tab tab-active" : "tab"}`。
- 运行时动态值优先转成 CSS 变量或状态 class；只有无法静态化的几何计算或平台补丁才允许 inline style。
- 只有 `DESIGN.md` 明确需要卡内操作时才增加对应文案字段和 handler。进入落地页默认由宿主落地页入口承担；只有用户明确要求，或 `DESIGN.md` 记录已确认玩法需要在特定卡内状态提供落地页入口时，才在 Widget 内增加真实跳转，且目标必须是本次落地页工程中已存在的页面。
- 离散交互保留：`onClick` / `onTap` / `onTouchStart` / `onTouchEnd` / `onTouchCancel` 可以用于按钮、选项、按压态、聚焦态和点击触发的局部状态切换；不要使用任何 `onXxxCapture`，当前运行环境不支持 Capture 阶段事件。
- 阻止冒泡必须使用对应离散事件的 `onXxxCatch` 写法，并在 handler 内先显式调用 `event.stopPropagation()` 再执行业务逻辑；不要把阻止冒泡逻辑写在普通 `onClick` / `onTap` 里，也不要改用 `onXxxCapture`。示例：

```tsx
<View
  className="card-action"
  onClickCatch={(event) => {
    event.stopPropagation();
    handleAction();
  }}
>
  <Text>操作</Text>
</View>
```

- move 阶段禁用：除 `components.md` 白名单内 `Swiper` / `Slider` 的组件自身交互外，不要生成 `onTouchMove` / `onMouseMove` / `onPointerMove` / `onDrag*` / `onPan*` / `onSwipe*`，不要用 `window` / `document` / `globalThis` / `Taro.eventCenter` 注册 `touchmove`、`mousemove`、`pointermove`、drag/pan/swipe 等全局 move 监听。
- `Canvas` 的组件边界和页面配置读取 `${SKILL_DIR}/references/opencard/components.md`；TSX 中不要生成基于 move 的拖拽、滑动、跟手绘制，也不要复用 `getMouseDragBindProps` 一类会注册全局 move 的工具。

## 点击事件坐标

原始组件点击 / 触摸事件的坐标规则以 `${SKILL_DIR}/references/opencard/coordinates.md` 为准，公共 Canvas 2D 第 7 节的取值顺序和坐标换算示例不适用于 OpenCard。Three.js 转发后的拾取回调按该文件中的 Three.js 指引处理。

## JSX 表达式绑定规则

- `Text`、`View`、`Button` 以及其他 Taro 组件都应遵守同一套 children 绑定约束。
- 纯静态展示内容允许直接使用裸文本片段，例如 `<Text>这是一段静态纯文本</Text>`。
- 当一个节点的 children 语义上是**一段完整的展示内容**，且这段内容里出现了动态表达式时，必须收敛为**一个** JS 表达式绑定；不要在同一个节点里交错写多个 `{}` 表达式和裸文本片段。
- 优先使用模板字符串、字符串拼接或预先计算好的展示字段，例如 `labelText`、`metaText`；目标是让节点 children 在 DSL 输出上保持单一绑定。
- 下列写法视为推荐：

```tsx
<Text>
  {`${fieldA} · ${fieldB} · ${fieldC}`}
</Text>

<Text>
  {`${name} ${value}${unit}`}
</Text>
```

- 下列写法视为禁止：

```tsx
<Text>
  {data.group} · {data.stage}
</Text>

<Text>
  {data.name} {data.ratios}%
</Text>

<Text>
  测试文本 {data.text}
</Text>
```

- 如果展示逻辑较复杂，先在组件体内计算，再一次性绑定：

```tsx
const primaryText = `${fieldA} · ${fieldB} · ${fieldC}`;
const secondaryText = `${name} ${value}%`;

return (
  <View className="demo-block">
    <Text className="demo-primary">{primaryText}</Text>
    <Text className="demo-secondary">{secondaryText}</Text>
  </View>
);
```

- 只有在确实需要不同片段使用不同样式、不同事件、不同语义节点或独立布局结构时，才把内容拆成多个子节点；不要仅为了拼接字符串而拆 children。
- 这条规则约束的是 **children 语法**，不是 `className`、不是样式层，也不是某个具体组件的私有写法。

## Actual FMP 标注

每个 OpenCard 工程的 `opencard/src` 全局必须且只能有一个 Actual FMP 标注。页面模板 `pages/index/index.tsx` 已经通过 `widget-body` 带好这一个稳定公共锚点；写业务 UI 时**保留它及其属性，只替换锚点内部的业务内容**，Header / Footer 与 Body 同级，不再增加 FMP wrapper；不得复制标记。

```tsx
<View
  className="widget-body"
  __lynx_timing_flag="__lynx_timing_actual_fmp"
>
  {phase === "loading" ? <Loading /> : null}
  {phase === "ready" ? <Content /> : null}
  {phase === "result" ? <Result /> : null}
</View>
```

- 作为标签属性写在支持组件上，例如 `View` / `Text` / `Image` / `Button` 等 Taro 真实节点。
- Loading / Ready / Result 等状态只切换公共 Body 内部的内容；不要在每个分支分别返回带标记的 Body，也不要把标记移到列表项或结果组件。
- 模板锚点是首屏 Loading 与业务内容共同的最小可见父容器，确保无论初始化状态如何都只上报一次；**不要把标记挪到条件分支内部**。
- 首屏只上报一次，整个 `opencard/src` 只能有一个标记；不得在 Loading / Ready / Result 等互斥分支、业务组件、列表项或新页面中添加第二个标记。
- 模板结构已不存在或业务确实需要新建首屏容器时，先删除旧标记，再在首屏一定渲染且可见的最小公共父容器补回一个；禁止“保留旧标记后再新增”。
- 不要标条件分支内部的 loading、skeleton、placeholder、数据未 ready 的分支、header、tab、导航、背景、装饰或业务内纯布局 wrapper。
- `vibecoding-interest-card validate opencard-structure` 经 `pnpm lint` 接入 `pnpm verify`；FMP 校验只检查标记数量，不检查位置。
- 重复标记时，改为各状态共用一个 `.widget-body`，内部切换内容，标记只放在 Body 上，再运行校验。

## 运行时 API

Taro 运行时 API 的白名单分层、`useCardTaro` 使用方式与时序、实例 API 的 promise / 直接语义、网络请求收敛与禁用 API，统一读取 `runtime.md`，本文件不再重复维护。

- 涉及任何 `@tarojs/taro` API、`useCardTaro`、生命周期 Hook，或 `request` / storage / system / media / location / context 等实例能力时，按 `runtime.md` 生成与自查。
- 本文件只约束 TSX 节点、结构、事件与样式连接输出层；运行时 API 能力边界以 `runtime.md` 为准。
- 滚动相关 DSL 输出（不生成 `scrollY` 节点、`ScrollView` 等白名单外纵向滚动组件）按 `${SKILL_DIR}/references/opencard/opencard.md`「交互硬约束」四类执行。

## 允许与禁止

| 类型 | 允许 | 禁止 |
| --- | --- | --- |
| 容器 | `View` 等 `components.md` 白名单组件 | `div`、`section`、`main`、`ul`、`li` 等 HTML 标签 |
| 文本 | 需要独立样式、换行或省略时使用 `Text`；纯静态展示内容可直接写裸文本 | `span`、`p`，或用裸文本承担独立样式 |
| 图片 / Canvas | 组件选择、资源类型和特殊配置按 `components.md` | `img`、原生 SVG 标签、SVG 资源、Canvas move 拖拽/跟手绘制 |
| 滚动/滑动 | 横向信息带固定高度、数量可控；逐项轮播或数值选择用 `Swiper` / `Slider` 组件自身能力；连续自由滚动按当前组件限制说明受限；纵向内容溢出用减项、摘要化、分页态切换、区域重组处理 | 纵向滚动容器、`scrollY`、`ScrollView` 等白名单外纵向滚动组件、依赖浏览器纵向 overflow 自然滚动、`scrollX` 与纵向滚动组合 |
| 业务 move 手势 | 不在业务层处理连续 move 阶段；只使用组件自身已封装的横向轮播（`Swiper`）或数值选择（`Slider`）交互 | 自写 `onTouchMove` / `onMouseMove` / `onPointerMove` / drag/pan/swipe、全局 move 监听或事件总线模拟滑动、拖拽、跟手移动 |
| 交互事件 | `onClick`、`onTap`、`onTouchStart`、`onTouchEnd`、`onTouchCancel` 等离散点击/触摸事件；需要阻止冒泡时使用对应的 `onXxxCatch` 并在 handler 内调用 `event.stopPropagation()` | 任何 `onXxxCapture`，普通 `onClick` / `onTap` 中直接承接阻止冒泡逻辑，以及 `onTouchMove`、`onMouseMove`、`onPointerMove`、`onDrag*`、`onPan*`、`onSwipe*`、`touchmove` / `mousemove` / `pointermove` 全局监听 |
| 表单 | 使用 `components.md` 白名单中的 Taro 表单组件 | 原生 `button`、`input`、`textarea` |

如果确实需要表格、列表 marker、徽标前缀或装饰内容，不要使用 Web 标签或 `::before` / `::after`；用 `View` / `Text` 真实节点表达。

## 结构规则

- 列表渲染使用 `Array.map`，子节点必须有稳定 `key`。
- 页面根节点使用 `View`；不要生成页面级或局部纵向滚动容器，也不要用 `ScrollView` 等白名单外纵向滚动组件、拖拽或业务 move 手势承接内容。横向列表、标签或卡片带必须固定高度和内容边界，并按 `opencard.md` 核对实际滚动路径；不要仅靠普通 `View` 的 overflow 宣称原生可滚动。若业务内容超出固定 widget，改为摘要、减项、分页态切换或弹层式状态切换；`Swiper` / `Slider` 只能用于明确的轮播或数值选择。
- Actual FMP 标记按本文「Actual FMP 标注」选择，整个 `opencard/src` 只能有一个。
- 条件渲染使用三元表达式并返回 `null`，避免 `0`、空字符串或非节点值泄漏到页面。
- 文本需要独立字号、颜色、行高、换行、省略或选择器命中时，必须包在 `Text` 中并给 class。
- 单个节点内如果承载的是一段完整展示内容，且内容中包含动态表达式，必须优先写成单一表达式绑定；纯静态文案可直接写裸文本。
- 可点击区域使用 `Button` 或带事件的 `View`，热区尺寸在 CSS 中明确，不靠文字自然撑开关键交互。每个业务可点击节点都要有稳定、非空且能描述动作或选项的可访问名称；已有明确可读文字时直接复用，没有可读文字的纯图片、图标或自定义视觉控件必须显式设置驼峰 `ariaLabel`（不要只写会被 Taro 丢弃的 kebab-case `aria-label`），不能依赖临时节点 ID。
- 图片外层使用明确尺寸或比例容器；图片和 Canvas 的组件边界按 `components.md`。
- 兴趣卡默认没有页面跳转和 TabBar；不要输出 `Taro.navigateTo` / `redirectTo` / `reLaunch` / `switchTab`，不要生成 `tabBar`。
- 多步骤流程在当前页面内用状态切换、条件渲染、弹层或局部组件完成，不通过新增页面承接。

## 样式连接

- 页面样式放在同目录 CSS，例如 `pages/index/index.css`，并由页面 TSX 显式 `import "./index.css"`。壳层 class 已在该文件预置；修改前读取完整文件，优先局部替换或追加业务规则。确需全量重写时，以完整当前内容为基础，写后核对壳层规则仍完整。按 `DESIGN.md` 的路径实际读取 Taro 参考及同目录 CSS，参考其信息层级、空间关系和反馈方式后结合业务重组，不整份照搬；页面增量样式局部追加在后面，不要新建 `layout.css`。
- 组件样式放在组件同目录 CSS，并由组件 TSX 显式导入。
- **`:root` 硬约束（全项目仅 `opencard/src/app.css` 可用）**：只有 `opencard/src/app.css` 允许 `:root`；其余 CSS 禁止，由 `pnpm --dir opencard run lint` 拦截，不要手工 grep。应用级变量上移 `app.css`；局部变量写在页面/组件 class 上；主题用 `.dark`。
- class 命名使用语义化前缀，避免通用 Tailwind 风格命名，如 `custom-feed-card`、`profile-avatar`、`metric-value`。
- 不要在 TSX 中输出 `px-*`、`flex`、`text-*`、`rounded-*`、`bg-*` 等 utility class。

## 迁移检查

从 Web/React 代码迁移到兴趣卡时，按顺序处理：

1. 把 HTML 标签替换为 Taro 组件。
2. 把伪元素、结构伪类和列表 marker 改为真实节点或数据层 class。
3. 把静态 inline style 和 Tailwind class 下沉为 CSS class。
4. 确认事件、条件渲染、列表 key、单页状态切换和交互热区。
5. 再按 `rendering.md` 写 Lynx 能用的 CSS，并用 `pnpm --dir opencard run lint` 拦截机械禁写。

## 自查清单

编码时遵循下列约束；复杂需求由 `pnpm verify`（含 opencard lint）自动验收。
- [ ] 根节点是 `View`，未使用纵向滚动、`ScrollView` 等白名单外纵向滚动/拖拽组件或浏览器纵向 overflow 自然滚动承接内容；如使用横向滚动、`Swiper` / `Slider`，仅使用平台或组件自身交互能力。
- [ ] `opencard/src` 已按本文「Actual FMP 标注」完成全局 exactly one Actual FMP 标注。
- [ ] 点击和 touch start/end 等离散交互保留；需要阻止冒泡的离散事件使用 `onXxxCatch` 并先调用 `event.stopPropagation()`；没有任何 `onXxxCapture`，没有在普通 `onClick` / `onTap` 中承接阻止冒泡逻辑，没有业务自写 `onTouchMove` / `onMouseMove` / `onPointerMove` / `onDrag*` / `onPan*` / `onSwipe*`，也没有全局 move 监听。
- [ ] 若使用 `Canvas`，已按 `components.md` 完成组件、属性、页面配置和禁止 move 交互自查。
- [ ] `@tarojs/components` 只导入真实使用且属于 `components.md` 白名单的组件，且未使用其中列明的禁用属性。
- [ ] 页面和组件都有对应 CSS 承接静态样式。
- [ ] `className` 是语义化业务类名，不是 Tailwind utility。
- [ ] 节点 children 在包含动态表达式时，相关文案、分隔符、单位和空格已收敛为单一表达式绑定；纯静态展示内容允许直接使用裸文本。
- [ ] inline style 只用于无法静态化的动态值或平台补丁。
- [ ] 列表有稳定 `key`，条件渲染不会泄漏 `0`。
- [ ] 所有业务可点击 `Button` / `View` 都有稳定、非空且描述动作或选项的可访问名称；无可读文字的图片、图标和自定义视觉控件已显式设置 `ariaLabel`，未依赖节点 ID。
- [ ] 运行时 API、`useCardTaro`、实例能力获取与初始化时序已按 `runtime.md` 自查（`CARD_INSTANCE_TARO_KEYS` 不上 root、无 `useLaunch`、bootstrap 只执行一次）。
- [ ] 没有页面跳转 API、`tabBar` 配置或 TabBar 图标生成逻辑。
