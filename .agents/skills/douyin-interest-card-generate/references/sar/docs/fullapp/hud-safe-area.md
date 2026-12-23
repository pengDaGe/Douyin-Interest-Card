# SAR 落地页 HUD 安全区

适用于 `sar_game/src/fullapp/` 的 2D / 3D 游戏。本文说明宿主测量、接线与 HUD 坐标换算。

## 渲染前测量

1. 首次布局前调用 `tt.getSystemInfoSync()`，读取 `safeArea`、`statusBarHeight`、`windowWidth/windowHeight`、`screenWidth/screenHeight`；Taro 页面用 `Taro.getSystemInfoSync()`。字段需检查有限数值、非负值和有效矩形，字段缺失不能当作已确认零遮挡。
2. `safeArea` 表示设备安全区域，**不保证包含宿主顶部导航栏**。读取宿主可用的导航边界。Taro 宿主优先参考已初始化工程中 `src/lib/custom-nav-layout.ts` 的 `measureCustomNavLayout()` 实现。它通过 `getCustomButtonBoundingClientRect({ measurementUnit: 'px' })` 读取 `customNavigation` 或 `capsule`，返回的 `paddingTop` 已包含顶部占用，不要再叠加状态栏高度。
3. 导航测量不可用时，使用当前宿主支持的胶囊边界与状态栏间距估算导航底边；仍不可用才使用 `statusBarHeight + 宿主导航高度兜底`。兜底高度集中配置，并记录测量来源，在真实宿主校准；禁止把固定 50px 当通用安全区。
4. 测量画布实际位置与显示尺寸。明确安全区、导航边界、页面及画布的坐标原点：设备 `safeArea` 通常是屏幕坐标，页面 selector rect 是视口坐标；先确认视口在屏幕中的起点再转换。不能凭 `screenHeight - windowHeight` 猜顶部偏移，也不能假定所有宿主的画布都从屏幕 y=0 开始。

Taro 宿主与游戏工程分别运行时，由宿主测量后通过**项目实际支持的 bridge / 配置接口**传给 fullapp View；接口不存在时先在项目源码建立并消费它，再重导出。不要凭空向 `<SarGame>` 添加 `safeArea` / `hudTop` props，也不要把宿主依赖直接导入独立游戏工程。已有 SAR 首页迭代时在业务页面增量接线；首次替换首页的备份规则见[落地页接入](integration.md)。

## 换算与布局

以所有边界已转换到同一屏幕坐标为前提：

```ts
// canvasScreenTop：已核实的画布屏幕坐标；height：画布显示高度（px）。
// safeTopScreen / safeBottomScreen：设备安全区上下边界。
// navBottomScreen：包含状态栏占用的宿主导航底边（屏幕坐标）。
const topPx = Math.min(height, Math.max(
  0, Math.max(safeTopScreen, navBottomScreen) - canvasScreenTop,
))
const bottomPx = Math.min(height, Math.max(
  0, canvasScreenTop + height - safeBottomScreen,
))

// 将遮挡区端点通过当前 View 的“显示像素 → 游戏 UI”逆变换。
// inverseUiY 必须含实际缩放与 letterbox / cover 的平移。
const hudTop = inverseUiY(topPx) + hudGap
const hudBottom = inverseUiY(height - bottomPx) - hudGap
```

`hudGap` 是游戏 UI 坐标中的视觉间距，由 DESIGN.md 决定，不是导航高度。顶部取安全区与导航遮挡的**最大底边**，不能相加；画布已在导航下方时只减一次画布起点，不额外加 padding。左右边界同样先转画布坐标，再通过 UI 逆变换计算，兼顾刘海与横屏遮挡。

- 无平移且画布直接缩放到设计高 `designHeight` 时，`inverseUiY(y) = y * designHeight / height`。例如 750×1588 只是设计坐标，不能直接把系统 px 当设计单位。
- 等比 contain / cover 时使用真实缩放和内容偏移，`inverseUiY(y) = (y - offsetY) / scale`，并与可见设计区域相交。不要一律用 `designHeight / windowHeight`。系统 px 不乘 `pixelRatio`；后者只用于绘图缓冲区分辨率。
- 顶部 HUD 的**整个包围盒**必须位于 `hudTop` 下方：处理文本基线、居中锚点、图标、血条高度和多行换行，不能只检查节点中心 y。底部按钮整个包围盒及命中区位于 `hudBottom` 上方；视觉位置变化时同步输入命中区域。
- 窗口尺寸/方向变化、重新进入或恢复且宿主布局变化时重新测量并更新 UI，保留本局进度；不缓存一次 `useMemo([])` 的测量结果用于所有布局。

## 验收

HUD 布局按宿主实测的窗口、安全区和导航边界换算；尺寸变化或恢复后重新测量，避免重复偏移。
