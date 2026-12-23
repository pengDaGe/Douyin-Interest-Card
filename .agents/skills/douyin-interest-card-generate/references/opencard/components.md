# 兴趣卡 OpenCard 组件能力入口

组件能力由 `douyin-interest-card-capability` Skill 维护。本文件只保留旧入口，防止历史 reference 继续读取已迁出的规则。

## 路径与读取顺序

1. 按生成 Skill 的路径约定定位已加载的 `douyin-interest-card-capability/SKILL.md`，把其所在绝对目录记为 `CAPABILITY_SKILL_DIR`。
2. 读取 `${CAPABILITY_SKILL_DIR}/references/opencard/component-guide.md`，确认兴趣卡组件公共规则和支持范围。
3. 检索 `${CAPABILITY_SKILL_DIR}/references/opencard/component/capability-index.json`。
4. 将命中记录的 `detail` 相对索引目录解析为绝对路径，读取对应原子详情，再按其中的可用属性、可用事件、专属规则和 Taro 示例实现。

工程 `cardType=post` 时，先读取 `${SKILL_DIR}/references/common/post-card-differences.md`。

## 组件导入与生成范围

- 业务代码只从 `@tarojs/components` 导入实际使用的 Taro 组件，不从浏览器 DOM、普通小程序私有组件或主应用组件库导入组件替代。
- AI 生成代码使用的组件范围为：`Text`、`View`、`Image`、`Icon`、`Map`、`Video`、`ChannelVideo`、`Swiper`、`SwiperItem`、`Slider`、`Progress`、`Button`、`Switch`、`Radio`、`RadioGroup`、`Checkbox`、`CheckboxGroup`、`Form`、`Label`、`Input`、`Textarea`、`Canvas`。
- `ScrollView` 仍不在当前 OpenCard 组件白名单内，`MovableArea`、`MovableView` 等拖拽组件不支持。固定 widget 内容超出时，应减项、摘要化或切换局部状态，不要生成纵向滚动容器。横向逐项翻页使用 `Swiper`；当前没有已接通的自由滚动容器，CSS `overflow-x` 不产生卡内自由滚动（见 `${SKILL_DIR}/references/opencard/rendering.md`）。横向轮播继续用白名单内 `Swiper`，不能把轮播视为自由滚动的等价替代；不要通过白名单外组件或业务层 `onTouchMove`、drag、pan、swipe、全局 move 监听来模拟滚动、滑动或拖拽。滚动/手势完整四类划分见 `${SKILL_DIR}/references/opencard/opencard.md`「交互硬约束」。
- SVG 资源不属于当前可用范围。图标和插图转换为 PNG、JPG 或 WebP 后通过 `Image` 使用。
- 不要生成浏览器 HTML 标签或原生 SVG 标签承接组件能力，例如 `div`、`span`、`img`、`button`、`svg`、`path`、`circle`、`defs`。

## 公共属性

- 生成范围内的组件支持 Taro 常规 `className`、`style`、`id`、`data-*` 等公共属性；静态样式优先写 CSS class，`style` 只承接动态几何值或平台补丁。
- 生成范围内的组件支持 `__lynx_timing_flag?: string`，首屏 Actual FMP 必须通过该属性标在一个真实 Taro 节点上。
- 离散事件和 `onXxxCatch` 的写法由 `taro-dsl.md` 约束；组件 reference 不重复维护事件规则。

## 不支持或有差异的属性

| 组件 | 不生成的属性 / 事件 | 行为差异或替代说明 |
| --- | --- | --- |
| `Text` | `space`；旧写法 `selectable`；不要依赖 `decode` 控制解码 | `decode` 设置无效，目标端默认会对 HTML 实体解码；连续空格和换行用真实文案、CSS white-space 或布局节点处理。`Text` 不作为 Flex / Grid 容器，布局与居中规则见 `rendering.md`。 |
| `Image` | `lazyLoad`、`svg`；`mode` 不使用 `widthFix`、`heightFix`、`top`、`bottom`、`left`、`right`、组合裁剪值；不要依赖 `webp` 开关 | `mode` 仅使用 `scaleToFill`、`aspectFit`、`aspectFill`、`center`；`webp` 属性设置无效，Lynx 默认可解析 WebP。图片资源使用 PNG、JPG、WebP 等位图格式；SVG 先转换为位图。 |
| `Button` | `hoverStartTime`、`hoverStayTime`、`hoverStopPropagation` | 如需无边框按钮，使用 `hideBorder?: boolean`；点击态和 hover 态用业务 class 表达。 |
| `Form` | `conversionTarget`、`clueComponentId` | 不生成普通小程序线索组件相关表单扩展属性。 |
| `Input` | `clueType` | 不生成线索分发相关属性；表单字段只使用常规 `name`、`value`、输入事件等能力。 |
| `Textarea` | `autoHeight`、`disableDefaultPadding`、`showConfirmBar`、`clueType` | 多行输入区域使用固定高度或父容器约束，不靠 `autoHeight` 撑开固定 widget；不生成线索相关属性。 |
| `Swiper` / `SwiperItem` | `displayMultipleItems`、`easingFunction` | 指示点颜色 `indicatorColor` / `indicatorActiveColor` 仅使用 `rgb()` / `rgba()` 格式；多项露出用固定尺寸、`previousMargin` / `nextMargin` 或静态横向布局替代。 |
| `Video` | `loop`、`controls`、`vslideGesture`、`vslideGestureInFullscreen`、`enableProgressGesture`、`enablePlayGesture`、`enablePlayInBackground`、`showMuteBtn`、`showPlaybackRateBtn`、`showScreenLockButton`、`showCastingButton`、`showProgress`、`showBottomProgress`、`playbackRateList`、`direction`、`signature`、`definition`、`posterSize`、`durationLimit`、`encryptedToken`、`enableDarkWaterMark` | 视频只做轻量播放展示，不生成全屏控制、手势调节、投屏、后台小窗、倍速、清晰度、水印、试看和加密播放能力。 |
| `Video` events | `onWaiting`、`onLoadedMetaData`、`onControlTap`、`onEnterBackground`、`onCloseBackground`、`onLeaveBackground`、`onControlsToggle`、`onPlayBackRateChange` | 只使用基础播放状态、时间进度和错误事件；不要依赖控件、小窗、倍速或元数据事件驱动 UI。 |
| `ChannelVideo` | `src`、`poster`、`controls`、`muted`、`initialTime` 以及未在本节列出的普通 `Video` 属性 | 这是按抖音视频 `itemId` 播放的 TT/OpenCard 原生组件，不是 URL 播放器；不要把普通 `Video` 的属性迁移过来。 |
| `Canvas` | `canvasId` | 使用 `id` / `type`。需要 Canvas 的页面配置 `renderOptions.lynx.enableCanvas = true`。 |

`Progress`、`Switch`、`Radio`、`RadioGroup`、`Checkbox`、`CheckboxGroup`、`Map`、`Video`、`ChannelVideo`、`Swiper`、`SwiperItem`、`Slider` 已在生成范围内。除上表列出的禁用属性、事件和行为差异外，可以使用其 OpenCard 类型允许的属性；不要为了还原普通小程序完整表面而生成类型中不存在的属性。

## 宿主承载

本文件仅约束 OpenCard 内部组件；Taro 落地页内嵌使用 SDK 的 `MiniappOpenCard`，读取 `${SKILL_DIR}/references/microapp/miniapp-open-card.md`。宿主环境版本由 SDK 自动处理，卡内数据请求不交给宿主。`initData` 必须显式传普通对象，无数据时写 `initData={{}}`；禁止省略或传 `undefined`、`null`、数组、基础类型、JSON 字符串或 URL 编码字符串。

## 特殊组件

### 首屏图片

首屏数据已有可展示的主图时，直接传入 `src`，不要等 `useDidShow`、尺寸查询或无关接口返回。轮播的离屏图片按需加载。

```tsx
import { Image, View } from '@tarojs/components';

function Cover({ coverUrl }: { coverUrl?: string }) {
  if (!coverUrl) return <View className="cover" />; // 等待地址时保留封面位置
  return <Image className="cover" src={coverUrl} mode="aspectFill" />;
}
```

```css
/* 自适应封面，示例中的最小高度按设计替换 */
.cover {
  width: 100%;
  height: 100%;
  min-height: 160px;
  flex-shrink: 0;
}
```

自适应主图按设计设置 `min-height`，没有下限就保留原布局。定高主图直接写设计高度，省略 `min-height`。

iOS 预加载时，父容器为 0×0，宽高都用百分比的主图会等到尺寸恢复才发请求。此时 `max-height: 100%` 也会把定高主图压回零。确需测量时，忽略零值并在首次显示后补测，不要反复换 `key` 或 `src` 强制重载。

### Button

- 兴趣卡可使用 `openType="share"`，并在页面入口注册 `useShareAppMessage`；目标、客户端版本判断与临时读取异常的建议见 `references/opencard/api.md`。低版本及未知状态的界面处理由开发者决定；不要在按钮点击回调中重复发起分享。作品卡不使用此能力。
- `Button` 可用于普通点击，也可在明确需要打开抖音视频播放页时使用 `openType="navigateToVideoView"`。这是视频开放能力，不是兴趣卡页面路由能力；仍然禁止 `Taro.navigateTo` / `redirectTo` / `reLaunch` / `switchTab`。
- `dataVideoId` 必填：未加密的抖音视频 id。`searchVideo` 返回的 `item_id` **经常为空**，必须同时从同条 `link` 解析。封面用返回的 `cover`。`dataVideoType` 默认传入 `'raw'`。失败回调 `onNavigateToVideoView` 必须打印 `errMsg` / `errNo`，不要静默吞掉。
- `onNavigateToVideoView` 的类型在 `opencard/types/douyin-open-capabilities.d.ts`。`@tarojs/components/types/Button` 没有该字段不代表运行时不支持，禁止删回调或改用 `canIUse`。
- 禁止空壳 `declare module "@tarojs/components"` / `"@tarojs/taro"`（会覆盖官方导出）。页面按下例断言 Button，禁止 `{...props as any}`。
  - `link` 形如 `https://www.douyin.com/video/{item_id}`，也可能带 query（`https://www.douyin.com/video/{item_id}?x-expires=...`）。解析：`const itemId = String(link).match(/\/video\/(\d+)/)?.[1] ?? ''`。解析不到就跳过该条，禁止编造。

用法示例：

```tsx
import type { ComponentProps, ComponentType } from "react"
import { Button as TaroButton } from "@tarojs/components"

const Button = TaroButton as ComponentType<
  ComponentProps<typeof TaroButton> & DouyinOpenButtonExtras
>

export function VideoButton({ menu }: { menu: { itemId: string } }) {
  return (
    <Button
      hideBorder
      openType="navigateToVideoView"
      data-video-id={menu.itemId}
      data-video-type="raw"
      onNavigateToVideoView={(event) => {
        if (event.detail?.errNo) {
          console.warn('[opencard] navigateToVideoView failed', {
            itemId: menu.itemId,
            errMsg: event.detail.errMsg,
            errNo: event.detail.errNo,
          })
        }
      }}
    >
      去抖音看视频
    </Button>
  )
}
```

### Map

- `Map` 可用于展示明确中心点和轻量地图标注，常用属性包括 `longitude`、`latitude`、`scale`、`markers`、`polyline`、`circles`、`controls` 以及点击/标记/区域变化事件。
- 地图必须有明确宽高或比例容器，不能依赖内容自然撑开。
- 不要把 `Map` 当作可自由拖拽的业务画布；业务交互应使用组件自身事件和离散状态切换。

### Video

- `Video` 可用于轻量视频展示，常用属性包括 `src`、`poster`、`autoplay`、`muted`、`initialTime`、`objectFit`，常用事件包括 `onPlay`、`onPause`、`onEnded`、`onTimeUpdate`、`onError`。
- 不生成 `controls`、`loop`、手势调节、后台小窗、倍速、清晰度、投屏、水印、试看、加密播放等普通小程序完整播放器属性；具体列表见上方「不支持或有差异的属性」。
- 视频区域必须有明确尺寸链路，避免在固定 widget 内挤压其他信息。
- 封面、视频与音频资源应来自稳定 URL 或项目静态资源；禁止直接引用开发沙盒地址（如 `aio_server` / `aio_fe` / `open_ai_coding_chat_server`）或外部不稳定临时链接。带 `x-expires` / `x-signature` / `Expires` / `lk3s` 等时效参数的 URL 属于临时链接，必须先用 `transfer_file` 转存到内部存储（或由服务端按 TOS 对象 key 实时取链）再引用。

### ChannelVideo

`ChannelVideo` 用抖音视频 ID 播放内容，仅支持 TT/OpenCard。它与接收 `src` 的普通 `Video` 是两套能力：

- OpenAPI 返回的 `link` / 分享链接通常是 HTML 详情页，不能直接传给 `<Video src>`。卡内播放抖音视频时使用接口返回的字符串 `item_id` 与 `itemIdType="raw"`；只有确认是可播放媒体资源的 URL 才交给普通 `Video`。用户要求卡内播放时保留卡内播放器，不仅改成站外跳转。
- 播放状态由组件 `onPlay` / `onPause` / `onError` 等实际事件驱动，不能切换数据或调用 context 后立即宣称已播放；原生 `ChannelVideo` 的实际播放需在支持它的 TT/OpenCard 宿主验证，H5 占位或构建通过不能代替。

- 必填 `itemId: string`。`itemIdType` 只能是 `'raw'` 或 `'encrypted'`；数字字符串必须配 `raw`，加密 token 必须配 `encrypted`。
- `itemId` 与 `itemIdType` 是不可拆分的数据对。禁止用数字 ID 再写 `itemIdType ?? 'encrypted'`；业务数据中任一字段缺失或组合不合法时，必须回退到一整组有效的 `itemId + itemIdType`，不能分别兜底。
- 外部 CardData 是运行时输入，即使 TypeScript 将 `itemId` 声明为 `string`，传入 `<ChannelVideo>` 前仍只在组件边界确认它确实是字符串；这项保护不要求修改用户的接口、schema 或通用 CardData 解析器。
- 19 位数字 ID 必须从数据源开始就以字符串传递。若它曾被解析为 JavaScript number，精度可能已经丢失，不能用 `String(number)` 补救。
- JSX 只写 `itemId` / `itemIdType`；Taro 会生成 `item-id` / `item-id-type`，业务代码不要重复手写 kebab-case 属性。
- 可使用 `autoplay`、`loop`、`objectFit="contain" | "fill" | "cover"`、`preload`。
- 可使用 `onError`、`onPlay`、`onPosterLoad`、`onMetadataLoad`、`onFirstFrame`、`onPause`、`onWaiting`、`onProgress`、`onStop`、`onEnd`。
- 若要通过 `taro.createChannelVideoContext(id)` 控制播放，组件必须设置相同的 `id`；该 API 只能通过 `useCardTaro` 获取的实例调用，见 `${SKILL_DIR}/references/opencard/api.md`。
- 不要把 `<ChannelVideo>` 降级为 `<View>`、`<div>` 或普通 `<Video>`。补丁包会负责 TT 页面静态注册；业务代码只需正常从 `@tarojs/components` 导入。

### Swiper / SwiperItem

- `Swiper` 必须配合 `SwiperItem` 使用；每个轮播项放在 `SwiperItem` 内。
- 可使用 `indicatorDots`、`indicatorColor`、`indicatorActiveColor`、`current`、`currentItemId`、`autoplay`、`interval`、`duration`、`circular`、`previousMargin`、`nextMargin` 和 `onChange` 等 OpenCard 类型允许的属性；`indicatorColor` / `indicatorActiveColor` 只写 `rgb()` / `rgba()`。
- 不生成 `displayMultipleItems` 或 `easingFunction`。
- 允许使用 `Swiper` 组件自身的横向轮播能力；不要用它兜底承接无限内容或纵向内容溢出，也不要在业务层补写 `onTouchMove` / swipe 手势。
- **禁止**在 `Swiper` / `SwiperItem` 及其子树写 `z-index`。

### Slider

- `Slider` 可使用 `value`、`min`、`max`、`step`、`disabled`、`showValue`、`activeColor`、`backgroundColor`、`blockColor`、`blockSize`、`onChange`、`onChanging` 等 OpenCard 类型允许的属性。
- `Slider` 只用于明确的数值选择，不用于拖拽布局、跟手动画或模拟进度条滚动。
- 如果业务传入受控 `value`，应在 `onChange` / `onChanging` 中按需要回写状态，避免业务状态与组件内部拖动值长期不一致。

### Canvas

- 普通 `Canvas` 只用于静态绘制、首帧绘制、定时动画或点击触发的离散重绘。
- SAR 引擎的 Canvas 类型、实例接线与生命周期按 `${SKILL_DIR}/references/sar/sargame.md` 处理，不强制改为普通 2D 绘制。SAR 卡内支持点击与长按；持续按住需要 start/end/cancel 接线及隐藏清理，不能用瞬时 tap 链路代替，详见[卡内接入](../sar/docs/card/integration.md#长按与按住操作)。
- 不要绑定或实现 `onTouchMove` / 拖拽 / 滑动 / 跟手绘制能力。
- 不生成 `canvasId`。用 `id` 标识节点。
- 普通 2D Canvas 的挂载与 `selectorQuery` 初始化读取 `${SKILL_DIR}/references/common/canvas-2d.md`。多步骤条件渲染仍须满足该文件的「先挂载再 init」；隐藏不要用 `pointer-events`（Lynx 不支持，见 `rendering.md`）。
- `type="webgl"` / Three.js 的挂载、API 注入与释放读取 `${SKILL_DIR}/references/common/canvas-3d.md`；WebGL Canvas 必须首帧常驻，loading 等状态覆盖在其上。
- 页面使用 Canvas 时，在页面 `config.ts` 中声明：

```ts
export default definePageConfig({
  renderOptions: {
    lynx: {
      enableCanvas: true
    }
  }
})
```

若同时读取 `${SKILL_DIR}/references/common/canvas-2d.md`，本文件的 OpenCard 限制优先：common canvas 中的拖拽、移动、跟手绘制示例不适用于兴趣卡。

## 组件迁移自查

- [ ] `@tarojs/components` 只导入真实使用且属于生成范围的组件。
- [ ] 未生成浏览器 HTML 标签、原生 SVG 标签或生成范围外的 Taro 组件。
- [ ] 未使用本文件列出的禁用属性，也未为了兼容普通小程序完整表面补写类型中不存在的属性。
- [ ] 静态样式通过 `className` 连接 CSS；`style` 只承接动态几何值或平台补丁。
- [ ] Actual FMP 标记写在支持 `__lynx_timing_flag` 的真实 Taro 节点上。
- [ ] 图片资源只使用 PNG、JPG、WebP 等位图格式，没有 SVG URL、SVG data URI 或 SVG base64。
- [ ] 如果使用 `Swiper` / `Slider`，只使用组件自身交互能力，没有自写 move、drag、pan、swipe 或全局 move 监听；`Swiper` / `SwiperItem` 及其子树没有写 `z-index`。
- [ ] 嵌套组件的内部元素非必要不添加 `z-index`；确需浮层时由组件根建立局部 stacking context，没有跨 stacking context 直接比较父子数值。
- [ ] 使用 `Canvas` 时已在页面 `config.ts` 声明 `renderOptions.lynx.enableCanvas = true`，且没有 move、拖拽、滑动或跟手绘制；2D 挂载与初始化已按 `${SKILL_DIR}/references/common/canvas-2d.md` 自查。

若能力 Skill、公共规则、索引或命中详情缺失/为空，停止组件实现并报告缺少的文件；不得使用通用 OpenCard 或普通小程序属性补齐兴趣卡子集。
