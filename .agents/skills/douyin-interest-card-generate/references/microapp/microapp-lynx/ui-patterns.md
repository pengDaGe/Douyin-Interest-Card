# Lynx 主应用常用界面写法

本文件按页面结构提供常见界面写法。写页面前读取全文，根据实际使用的组件和布局匹配适用条件、实现要求与验证方式；实现中增加或改变结构时重新匹配。使用 Taro 基础组件与页面 CSS。标为“验证场景示例”的尺寸、颜色和内容只用于说明写法，实际页面按设计要求取值，并在目标端检查。

## Button 与点击项

使用场景与实现要求：

默认优先使用 Taro `Button`；依赖表单或 `openType` 等原生按钮能力时保留 `Button`。只有在 `Button` 无法实现所需图文层级或样式时，才使用整块 `View` 绑定 `onClick`，内层负责排版。定高、圆角、隐藏默认边框和文字居中按 `Button` 的属性与布局处理。

Lynx 默认按钮边框通过组件属性控制。依据本轮 `DESIGN.md`、参考图或现有页面判断目标外观：

- 明确采用平台默认按钮外观时，保留默认边框。
- 按钮使用自定义背景、圆角或描边等外观时，Taro JSX 设置 `hideBorder`（原生 TTML 对应 `hide-border`）；需要描边时，再通过按钮自身的 `className` 实现。
- 只有功能描述、没有外观要求时，可选择默认 `Button` 外观并在预览中核对。这是实现选择，不能把“没有写无边框”理解为设计要求保留默认边框。

不能通过 `border: none`、`::before` / `::after` 或基础库内部节点、类名覆盖默认边框。使用 `hideBorder` 后，核对编译产物中的 `button` 模板透传 `hide-border`，并在目标端确认最终外观。

按钮文字节点单独设置字号、颜色、行高和对齐；禁用时同时改变样式和阻止业务回调。长文案换行后仍在操作区内居中。

结构示例：以下 `Button` 按无默认边框设计设置 `hideBorder`；自定义点击区示例仅在上述自定义条件下使用。

```tsx
<Button className='action-button' hideBorder onClick={submit}><Text className='action-button__text'>确认</Text></Button>
```

```tsx
<View className={`custom-action ${disabled ? 'custom-action--disabled' : ''}`}
  onClick={() => { if (!disabled) submit() }}>
  <View className='custom-action__content'>
    {icon ? <View className='custom-action__icon'>{icon}</View> : null}
    <Text className='custom-action__text'>需要换行的操作文案</Text>
  </View>
</View>
```

```css
.action-button, .custom-action { box-sizing: border-box; display: flex; align-items: center; justify-content: center; }
.action-button__text { text-align: center; }
.custom-action__content { display: flex; flex-direction: row; align-items: center; justify-content: center; max-width: 100%; min-width: 0; }
.custom-action__icon { flex-shrink: 0; }
.custom-action__text { min-width: 0; text-align: center; white-space: normal; }
```

验证场景示例：全宽操作区、高 88rpx、左侧 20rpx 图标、长文案换行。只有实际需要图标时才渲染图标节点；文字字号、行高、颜色、间距和禁用态颜色按目标界面设置。

```css
.action-button, .custom-action { width: 100%; min-height: 88rpx; padding: 16rpx 24rpx; border-radius: 16rpx; }
.action-button__text { line-height: 36rpx; }
.custom-action__icon { width: 20rpx; height: 20rpx; margin-right: 12rpx; }
.custom-action__text { line-height: 36rpx; }
.custom-action--disabled { background: #a7aec2; }
```

## 单行输入与相邻操作

使用场景：单行搜索或填写内容，右侧有清空、提交等独立点击操作。`Input` 占用操作按钮之外的剩余宽度；操作按钮有自己的宽度和点击高度。输入文字和占位文字分别设置可读颜色。当前 Lynx 入口的 `placeholderClass` 不生效，占位文字用页面 CSS 的 `::placeholder` 设置。

```tsx
<View className='input-row'>
  <Input className='input-row__field' value={value} placeholder='请输入内容'
    onInput={event => setValue(event.detail.value)} />
  <View className='input-row__action' onClick={() => setValue('')}><Text>清空</Text></View>
</View>
```

```css
.input-row { display: flex; flex-direction: row; align-items: center; padding: 8rpx 12rpx; }
.input-row__field { flex: 1 1 0; min-width: 0; height: 72rpx; color: #18213b; }
.input-row__field::placeholder { color: #667085; }
.input-row__action { flex-shrink: 0; min-width: 96rpx; min-height: 72rpx; display: flex; align-items: center; justify-content: center; }
```

颜色和尺寸是验证页示例，按界面要求设置。生成后在目标端检查占位文字、实际输入、清空和键盘弹起时的操作入口；多行输入使用 `Textarea` 的能力约束，不套用单行高度。

## 横向标题行、分类标签与双列卡片

使用场景与实现要求：

横向标题行指左侧放页面名称或卡片标题、右侧放操作入口的场景。左侧文字可能较长时，其容器使用 `flex: 1 1 0; min-width: 0`，右侧操作使用 `flex-shrink: 0`。页面顶部栏和分类标签栏的实际高度应容纳文字行高、上下内边距和点击区域，不能用更小的固定高度裁切文字。两列卡片给每列相同的 `flex: 1 1 0; min-width: 0`；文字放在卡片内，图片容器先取得列宽，再设置明确高度。长标题是否换行由设计要求决定，生成后检查真机文字与相邻内容的边界。

结构示例：以下类分别对应横向标题行和双列卡片，按页面实际使用的部分选用。

```css
.toolbar { display: flex; flex-direction: row; align-items: center; }
.toolbar__title-wrap { flex: 1 1 0; min-width: 0; }
.toolbar__action { flex-shrink: 0; }
.two-column { display: flex; flex-direction: row; }
.two-column__item { flex: 1 1 0; min-width: 0; }
.two-column__image { width: 100%; }
.two-column__text { display: block; white-space: normal; }
```

验证场景示例：两列间距为 `16rpx`、图片占位区高 `220rpx`；业务页面按目标界面设置列间距和图片高度。

```css
.two-column { gap: 16rpx; }
.two-column__image { height: 220rpx; }
```

### 分类标签栏

使用场景：一行标签切换下方列表。栏容器负责上下留白，标签容器负责背景、内边距和点击，`Text` 负责字号与行高；下面的列表作为栏的下一个节点。栏高度至少容纳标签高度与上下留白，选中态不能改变栏高或把列表压到标签上。

```tsx
<View className='category-bar'>
  {categories.map((label, index) =>
    <View key={label} className={`category-chip ${active === index ? 'category-chip--active' : ''}`}
      onClick={() => setActive(index)}><Text className='category-chip__text'>{label}</Text></View>)}
</View>
<View className='category-results'>{results}</View>
```

```css
.category-bar { display: flex; flex-direction: row; align-items: center; min-height: 88rpx; padding: 12rpx; box-sizing: border-box; }
.category-chip { padding: 10rpx 16rpx; margin-right: 12rpx; border-radius: 12rpx; }
.category-chip__text { font-size: 26rpx; line-height: 36rpx; }
.category-chip--active { background: #b8cbff; }
```

`88rpx`、字号和间距是验证页示例。长标签、选中态及下方列表起点在目标端一起检查。

### 翻面卡里的名称和数量

使用场景：卡片正面展示摘要，点击后背面展示一行较长名称和右侧数量。卡片和正反面使用同一宽度；背面横向行占满卡片内容宽度。名称拿剩余宽度并允许换行，数量保持自身宽度。仅有两列文字时使用这一结构；动画效果另按设计实现和验证。

```tsx
<View className='flip-card' onClick={() => setFlipped(value => !value)}>
  {flipped ? <View className='flip-card__face'>
    <View className='flip-card__row'>
      <Text className='flip-card__name'>较长的项目名称及说明</Text>
      <Text className='flip-card__amount'>2 项</Text>
    </View>
  </View> : <View className='flip-card__face'><Text>正面摘要</Text></View>}
</View>
```

```css
.flip-card, .flip-card__face { width: 100%; min-width: 0; box-sizing: border-box; }
.flip-card__row { width: 100%; display: flex; flex-direction: row; align-items: flex-start; }
.flip-card__name { flex: 1 1 0; min-width: 0; white-space: normal; }
.flip-card__amount { flex-shrink: 0; margin-left: 12rpx; }
```

生成后在目标端翻到背面，检查名称按词句换行、数量完整显示、正反面宽度相同，并一起核对字号、行高和外层宽度。

### 固定列数的多组网格

使用场景：多组数量不同、但每组使用同一列数和同一规格卡片的选择界面。每组单独渲染标题和网格；以下为每行四项的示例。卡片宽度由列数和间距算出；图片区域给明确高度，名称在图片下方单独排版；选中标记定位在卡片内，不占排版高度。操作区放在所有网格之后，长内容页面沿本文件的 `ScrollView` 结构滚动。

```tsx
{groups.map(group => <View key={group.id} className='grid-group'>
  <Text className='grid-group__title'>{group.title}</Text>
  <View className='choice-grid'>{group.items.map(item =>
    <View key={item.id} className='choice-tile' onClick={() => toggle(item.id)}>
      <View className='choice-tile__image' />
      <Text className='choice-tile__name'>{item.label}</Text>
      {selected.includes(item.id) ? <Text className='choice-tile__check'>✓</Text> : null}
    </View>)}</View>
</View>)}
<View className='grid-action'>{action}</View>
```

```css
.choice-grid { display: flex; flex-direction: row; flex-wrap: wrap; gap: 12rpx; }
.choice-tile { position: relative; width: calc((100% - 36rpx) / 4); box-sizing: border-box; padding: 8rpx; }
.choice-tile__image { width: 100%; height: 96rpx; }
.choice-tile__name { display: block; line-height: 30rpx; text-align: center; }
.choice-tile__check { position: absolute; top: 4rpx; right: 4rpx; }
```

列数、图片高度和间距是验证页示例。生成时按目标列数重新计算宽度，并在目标端核对每组首末项、选中前后卡片尺寸、图片裁切及操作区可达。动态不等高瀑布流和大量列表按各自组件能力选型。

## 页面主内容滚动与横向列表

使用场景与实现要求：

需要整页文章、长列表等纵向自由滚动时，使用 `ScrollView scrollY`；横向卡片等自由滚动使用 `ScrollView scrollX`；按项翻页或吸附选择使用 `Swiper`。先确定实际滚动边界，再给滚动区和父级设置可解析的视口尺寸，使内容在该方向超出视口。纵向 Flex 布局中的滚动区分配剩余高度并设 `min-height: 0`；横向滚动区有明确高度，内部内容横向排列、不收缩且宽于视口。嵌套滚动和弹层正文分别设置自己的视口。普通 `View` 的 `overflow` 用于裁剪内容，不承接手指滚动。

结构示例：下面是“顶部导航和底部操作固定，中间文章或列表可上下滑动”的页面；没有固定底部操作时无需生成该区域。页面根节点是 `View`，其父级须有可解析的高度；根节点占满页面可用高度。导航占位、纵向 `ScrollView` 和底部操作作为同级区域排列。`ScrollView` 分配剩余高度并设 `min-height: 0`，正文放在其中。需要横向卡片时，才在正文中另放一个 `scrollX` 的 `ScrollView`。示例中的 `scrollY={!overlayOpen}` 只用于打开弹层时暂停背景滚动；没有弹层的页面使用 `scrollY`。

```tsx
<View className='page'>
  <CustomNavSpace />
  <ScrollView className='page__scroll' scrollY={!overlayOpen}>
    {content}
    <ScrollView className='horizontal-list' scrollX>
      <View className='horizontal-list__track'>
        {items.map(item => <View key={item.id} className='horizontal-list__item'>{item.content}</View>)}
      </View>
    </ScrollView>
  </ScrollView>
  <View className='page__footer'>{action}</View>
  {overlayOpen ? overlay : null}
</View>
```

```css
.page { height: 100%; min-height: 0; display: flex; flex-direction: column; }
.page__scroll { flex: 1 1 0; min-height: 0; }
.page__footer { flex-shrink: 0; }
.horizontal-list { width: 100%; height: 120rpx; }
.horizontal-list__track { display: flex; flex-direction: row; width: 900rpx; height: 100%; }
.horizontal-list__item { width: 300rpx; flex-shrink: 0; }
```

验证场景示例：横向视口高 `120rpx`、三项各宽 `300rpx`，内容总宽 `900rpx`。生成时按实际卡片数、宽度和间距计算内容宽度，保证其超过视口；真机分别检查横向末项、反向返回，以及纵向正文是否仍能滑动。上面的尺寸只用于这个示例。

### 长文章的返回入口

使用场景：从列表打开长文章，正文可以上下滑动，返回入口始终留在顶部。文章层作为页面根节点的子节点，顶部导航占位、固定标题行和正文 `ScrollView` 纵向排列。返回入口在标题行内，不放进正文滚动内容；点击后关闭文章层，保留列表原滚动位置。真实跨页导航按页面栈使用公开导航 API，这里的状态切换示例只用于同页详情。

```tsx
{articleOpen ? <View className='article-page'>
  <CustomNavSpace />
  <View className='article-page__header'>
    <View className='article-page__back' onClick={() => setArticleOpen(false)}><Text>返回</Text></View>
    <Text>文章标题</Text>
  </View>
  <ScrollView className='article-page__scroll' scrollY>{articleBody}</ScrollView>
</View> : null}
```

```css
.article-page { position: fixed; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; background: white; }
.article-page__header { flex-shrink: 0; min-height: 100rpx; display: flex; align-items: center; }
.article-page__back { flex-shrink: 0; min-width: 140rpx; min-height: 72rpx; display: flex; align-items: center; }
.article-page__scroll { flex: 1 1 0; min-height: 0; }
```

尺寸是验证页示例。目标端分别在文章首屏、滑动到末项后点击返回，检查返回入口命中、列表位置和实际去向。

## 滚动浏览与局部操作

使用场景与实现要求：长页面中的部分内容需要连续拖动、缩放或绘制，例如海报编辑、签名、图片裁剪标注。当局部操作与页面滚动使用相同手势时，可提供明确的操作入口，将浏览与操作分开。浏览状态展示内容或已生成的结果；操作状态给交互区域分配独立空间，完成入口始终可见。

结构示例：浏览区使用 `ScrollView`，操作区使用剩余可用空间。页面保存笔迹、位置、缩放比例等操作数据，切换浏览与操作状态时保留这些数据，再次进入操作时恢复原内容。

```tsx
<View className='operation-page'>
  <CustomNavSpace />
  {operating ? <>
    <View className='operation-toolbar'>
      {tools}
      <Button hideBorder onClick={finishOperation}><Text>完成</Text></Button>
    </View>
    <View className='operation-stage'>{interactiveContent}</View>
  </> : <ScrollView className='operation-scroll' scrollY>
    {displayContent}
    <Button hideBorder onClick={enterOperation}><Text>进入操作</Text></Button>
    {resultActions}
  </ScrollView>}
</View>
```

```css
.operation-page { height: 100%; min-height: 0; display: flex; flex-direction: column; }
.operation-scroll, .operation-stage { flex: 1 1 0; min-height: 0; }
.operation-toolbar { display: flex; flex-direction: row; align-items: center; flex-shrink: 0; }
```

进入操作后，按交互区域的实际尺寸初始化组件并恢复内容；完成时先确认或生成结果，成功后更新浏览内容，再返回浏览。失败时保留操作内容并显示重试入口。交互内容按可用宽高布局，避免将完成按钮挤出屏幕。

Canvas 海报可在浏览时使用导出的图片，操作时挂载 Canvas，完成后导出新图片再返回浏览；笔迹等数据由页面保存，重新进入时恢复。其他场景按组件能力选择浏览内容和结果形式。

生成后在目标端从内容中央起滑，检查浏览状态能到达底部操作并返回首屏；进入操作后检查真实交互、完成和结果保留，再次进入仍能恢复内容。PC 滚轮或仅沿页面边缘滑动不能代替内容区域的触摸验证；无可用设备时记录对应操作未验证。

## 全屏遮罩与 Dialog / Sheet 面板

使用场景与实现要求：需要遮住当前页面内容并显示居中 Dialog 或底部 Sheet 时，页面主要内容与遮罩作为页面根节点下的两个并列节点。遮罩固定覆盖页面视口：`position: fixed; top: 0; left: 0; width: 100vw; height: 100vh`。页面根节点可用 `min-height: 100vh`，让主要内容按需增长；在目标端确认遮罩覆盖实际页面视口。

```tsx
<View className='page'>
  <View className='page__content'>{pageContent}</View>
  {open && <View className='overlay'>{dialogOrSheet}</View>}
</View>
```

遮罩内放面板：底部 Sheet 贴底，居中 Dialog 居中；面板宽高由目标界面决定。若用独立的半透明背景节点承接点外关闭，将它与面板并列，并设置 `position: absolute; top: 0; left: 0; width: 100%; height: 100%`。该节点的宽高同时确定蒙层绘制范围和点外关闭的点击区域。

面板和主要操作保持在遮罩内，内容末项可达。固定头部与底部操作、正文需要滚动时，按面板和头尾的实际尺寸限定正文视口，让长内容只在该视口的 `ScrollView` 内滚动，头尾保持可见且能点击。页面背景使用 `ScrollView` 且弹层打开时需暂停背景滚动的，打开时将背景 `scrollY` 设为 `false`，关闭后恢复。

结构示例：以下适用于头尾固定、正文需要滚动的 Dialog / Sheet；其他结构按实际滚动范围实现，页面只生成需要的面板类型。

```tsx
<View className={`overlay ${isDialog ? 'overlay--center' : ''}`}>
  <View className='overlay__backdrop' onClick={onClose} />
  <View className={`panel ${isDialog ? 'panel--dialog-example' : 'panel--sheet-example'}`}>
    <View className='panel__header'>{title}{close}</View>
    <View className='panel__body-window'>
      <ScrollView className='panel__body' scrollY>{body}</ScrollView>
    </View>
    <View className='panel__footer'>{action}</View>
  </View>
</View>
```

```css
.overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; box-sizing: border-box; display: flex; align-items: flex-end; justify-content: center; }
.overlay--center { align-items: center; }
.overlay__backdrop { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }
.panel { position: relative; max-height: 100%; min-height: 0; box-sizing: border-box; }
.panel__header { position: absolute; top: 0; left: 0; right: 0; height: 112rpx; box-sizing: border-box; }
.panel__body-window { position: absolute; top: 112rpx; bottom: 140rpx; left: 0; right: 0; overflow: hidden; }
.panel__body { width: 100%; height: 100%; }
.panel__footer { position: absolute; bottom: 0; left: 0; right: 0; height: 140rpx; box-sizing: border-box; }
```

验证场景示例：遮罩为半透明黑色、面板为白色；底部 Sheet 宽 `100%`、高为遮罩的 `75%`；居中 Dialog 宽 `88%`、高为遮罩的 `60%`。头部 `112rpx`、底部 `140rpx` 是示例占位尺寸，正文视口的 `top`、`bottom` 分别与这两个区域的实际高度一致。业务页面按目标界面确定颜色、尺寸和操作区，检查短内容、长内容、正文末项、关闭和确认操作是否可见且能点击。

```css
.overlay__backdrop { background-color: rgba(0, 0, 0, .55); }
.panel { background: white; }
.panel--sheet-example { width: 100%; height: 75%; }
.panel--dialog-example { width: 88%; height: 60%; }
```
