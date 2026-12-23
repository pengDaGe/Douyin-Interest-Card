---
name: microapp-page-webview
description: 在上游选择 WebView 时生成或续改抖音小程序主应用页面，使用原 Taro 模板和 WebView 组件、样式与自然滚动规则。
---

# WebView 页面生成

业务准入沿用上游主 Prompt，按业务 Skill 的现有组件、平台 API 与服务域规范生成。新建工程显式使用 `init.sh --renderer webview` 并保留业务参数，模板是 `templates/taro`。既有工程沿用实际结构和依赖；WebView 页用已有有效默认值或页面级 `renderType: 'webview'`。只处理本次指定 renderer。无法实现的核心功能说明阻塞。

采用 Lynx 构建配置的工程，所有主应用页面统一使用普通 CSS 和 Taro 基础组件，包括 WebView 页面。采用 WebView 构建配置的工程，按下文的 Tailwind 与 SDK UI 要求实现。续改时保留原有构建配置、样式与组件依赖。各页面可使用的组件和平台 API，按该页实际 renderer 核验。

### Tailwind First


落地页的视觉 token、容器克制、页面结构以目标工程 `DESIGN.md` 为准。本节只约束**怎么写进代码**（Tailwind），不要另造一套颜色/圆角。

- 普通 microapp 默认必须使用 TailwindCSS 实现静态样式：布局、间距、字号、圆角、阴影、颜色、响应式和状态样式优先写 `className`。
- SCSS / CSS Modules 只用于 Tailwind 难以表达的复杂动画或少量样式补丁；不能用 CSS 文件替代本可用 Tailwind 表达的主要页面样式。
- 内联 `style` 只允许用于运行时动态值或 Taro 兼容补丁，例如接口返回背景图、主题色 token、动态尺寸/定位。
- 禁止使用带固定 px 的 Tailwind 任意值，如 `w-[340px]`、`text-[14px]`、`p-[16px]`；禁止用 `style={{ width: '200px', fontSize: '14px' }}` 承接静态尺寸。
- Tailwind `/N` 透明度类必须完整静态出现在源码中，例如 `bg-white/95`；不要拼接 `bg-${color}/30`。
- `ScrollView` 背景色异常时优先排查是否用了 `ScrollView` 容器本身，必要时用小范围 inline style。
- 落地页主列表不要用 `ScrollView`。抖音 H5 预览会丢掉 `scroll-view` 整棵子树（组件外的内容还在、内部列表空白）；真机可以正常滚动。主列表用 `View`，让页面自然滚动。

### 组件库使用


当前模板的 `@open-dy/vibecoding-sdk-taro/ui/*` 是 Taro 适配的 shadcn/ui 风格组件库（Tailwind + SDK theme、cva 等），没有 Radix。具体导出以已安装包的类型声明和 `exports` 为准，不要臆造 API。

实现任何页面前，必须先检查 `@open-dy/vibecoding-sdk-taro/ui/*` 是否已有可复用组件；存在则优先使用，不得绕过。

续改历史工程时，若已有 `src/components/ui` 且页面正在使用，保留现有组件与业务改动；本节的 SDK 导入约定用于当前模板，不要求为普通续改强制迁移。

| 场景 | 做法 |
| --- | --- |
| SDK 已有通用 UI 组件 | 从 `@open-dy/vibecoding-sdk-taro/ui/*` 导入，禁止在页面内自造同类通用组件 |
| SDK 缺失、但业务需要的项目专属组件 | 在项目源码中新增业务组件；不要直接修改 `node_modules` 或复制整套 SDK UI |
| 普通按钮 / 输入框 / 多行输入 / Label / Switch / Slider / Progress | 页面必须从 `@open-dy/vibecoding-sdk-taro/ui/*` 导入。**禁止**在 `src/pages/**` 从 `@tarojs/components` 导入 `Button`、`Input`、`Textarea`、`Label`、`Switch`、`Slider`、`Progress`（ESLint `no-restricted-syntax`） |
| `openType` 原生能力 | 仍从 `@open-dy/vibecoding-sdk-taro/ui/button` 导入。传 `openType` 时渲染原生 Button，Taro / 抖音文档里的对应属性、事件原样透传（如 `onGetPhoneNumber`、`dataVideoId`）；不要在页面里 `import { Button } from '@tarojs/components'` |
| `View`、`Text`、`Image`、`Camera`、`Canvas` 等原语 | 直接使用 `@tarojs/components` |

常见组件清单：

| 分类 | 组件 |
| --- | --- |
| 按钮 | `button` `button-group` `toggle` `toggle-group` |
| 表单 | `input` `input-group` `input-otp` `textarea` `checkbox` `radio-group` `switch` `select` `combobox` `slider` `field` `label` |
| 卡片/布局 | `card` `separator` `resizable` `scroll-area` `aspect-ratio` |
| 弹窗/浮层 | `dialog` `alert-dialog` `drawer` `sheet` `popover` `dropdown-menu` `menubar` |
| 反馈 | `alert` `sonner` `spinner` `progress` `skeleton` |
| 导航 | `tabs` `navigation-menu` `pagination` |
| 数据展示 | `table` `badge` `avatar` `carousel` `accordion` `collapsible` `empty` `item` `calendar` |
| 工具 | `portal` `helpers` |

- `Input`、`Card`、`Badge` 等组件内部已有视觉容器时，禁止外面再套重复边框/背景的 `View`；覆写样式直接通过组件 `className`。
- 页面中连续的标题/说明 `Text` 必须加 `block`，确保纵向排版和 `mb-*` / `mt-*` 生效。
- `Button` 组件中的 `openType` 为 `addShortcut`，按钮功能为添加小程序到桌面。

代码示例为：

```tsx
import { Button } from "@open-dy/vibecoding-sdk-taro/ui/button";

export default function Index() {
  const onShortcutBind = useCallback(
    // 快捷方式添加回调，errNo 为 0 时成功，否则失败
    (e: { detail?: { errMsg?: string; errNo: number } }) => {
      console.log("触发了快捷方式回调：", e.detail);
    },
    [],
  );
  return (
    <Button openType="addShortcut" onAddShortcut={onShortcutBind}>
      点击我添加到桌面
    </Button>
  );
}
```

- `Button` 组件中的 `openType` 为 `navigateToVideoView`，按钮功能为跳转到抖音视频播放页。
  - `dataVideoId` 必填：未加密的抖音视频 id。必须来自服务端 `searchVideo` 返回的 `item_id`（也可从 `link` 如 `https://www.douyin.com/video/{item_id}` 解析）；封面用返回的 `cover`。**禁止**编造 itemid / 封面。
  - `dataVideoType` 默认传入 `raw`。
  - 事件 `onNavigateToVideoView` 的 `e.detail`：成功 `{ errMsg: 'navigateToVideoView:ok' }`；失败 `{ errMsg: 'navigateToVideoView:fail …', errNo }`，典型错误码 `20000` 参数错误、`10301` 宿主未实现、`10401` 打开 schema 失败 / 内部错误、`21508` 抖音号未开通能力、`21509` 视频不存在或已删除。
  - 落地页走 `@open-dy/vibecoding-sdk-taro/ui/button`；回调类型由 `@open-dy/vibecoding-sdk-taro/types/taro` 提供。
  - **只能使用本按钮形态**；API 调用方式已废弃且无法正常调用。

代码示例为：

```tsx
import { Button } from "@open-dy/vibecoding-sdk-taro/ui/button";

export default function Index() {
  const onNavigateToVideoView = useCallback(
    (e: { detail?: { errMsg?: string; errNo?: number } }) => {
      if (e.detail?.errNo) {
        console.warn("跳转视频播放页失败", e.detail);
        return;
      }
      console.log("跳转视频播放页成功");
    },
    [],
  );
  return (
    <Button
      openType="navigateToVideoView"
      dataVideoId={videoId}
      onNavigateToVideoView={onNavigateToVideoView}
    >
      去抖音看视频
    </Button>
  );
}
```

- 拍抖音：`channel: "video"` 的类型在 `types/douyin-open-capabilities.d.ts`。官方 `ShareAppMessageReturn` 没有 `channel` 时不要删掉该字段，也不要写 `declare module "@tarojs/taro"` 去覆盖官方模块。

代码示例为：

```tsx
import { useShareAppMessage } from "@tarojs/taro";
import { Text } from "@tarojs/components";
import { Button } from "@open-dy/vibecoding-sdk-taro/ui/button";

export default function Index() {
  useShareAppMessage(() => ({
    channel: "video",
    success: () => {
      console.log("分享成功");
    },
    fail: (error: unknown) => {
      console.warn("分享失败", error);
    },
  }));

  return (
    <Button openType="share" dataChannel="video">
      <Text>拍抖音</Text>
    </Button>
  );
}
```


## 页面样式与组件约束

- 固定比例图片不要把尺寸和圆角直接放在裸 `Image` 上。外层 `View` 固定宽高、圆角和 `overflow-hidden`，内部 `Image` 用 `w-full h-full block` + `mode="aspectFill"`。
- `Textarea` 自适应填满容器时，不要外包 `ScrollView`；使用固定高度或 `flex-1 relative` 外层，`Textarea` 绝对定位填满。
- 横向滚动 `ScrollView`（`scrollX`）：必须显式设置高度；内部承接横向子项的 `View` 用 `flex flex-row w-max` + 子项 `shrink-0`，不要用 `inline-flex`（真机会压缩/换行）。
- 页面默认只应纵向滚动。任何会撑出视口宽度的内容（绝对定位越界、`translate` / `scale`、大范围模糊、负 margin、过宽子项等）都必须在就近容器用 `overflow-hidden`（或独立裁剪层）裁掉，避免扩大整页可滚动区域导致非预期横滑；需要横向浏览时，用固定高度的 `scrollX` / 局部横向容器承接，不要靠整页横滑。

- 图形外层容器必须有明确宽高，避免资源渲染失败导致布局塌陷；普通 microapp 可用 Tailwind 尺寸类，兴趣卡写入 CSS class。
- 固定比例图片必须用固定宽高 `View` 包裹并隐藏溢出；落地页可用 Tailwind 尺寸/圆角/溢出类，兴趣卡必须把等价的 `width` / `height` / `overflow` / `border-radius` 写入 CSS class。内部 `Image` 需要填满容器并 `mode="aspectFill"`。
- 样式策略以场景 reference 为准；原 WebView 工程默认 TailwindCSS 优先，兴趣卡明确使用纯 CSS 时不套用 Tailwind 规则。
- 原 WebView 工程的布局、间距、字号、圆角、阴影、颜色、响应式和状态样式优先写 `className`。
- 原 WebView 工程中 SCSS / CSS Modules 只用于 Tailwind 难以表达的复杂动画或平台兼容补丁；兴趣卡按其 reference 使用 CSS 文件承接样式。

- 落地页：`View`、`Text`、`Image` 等原语用 `@tarojs/components`；`Button`、`Input`、`Textarea`、`Label`、`Switch`、`Slider`、`Progress` 按工程实际组件库导入：当前 SDK 化 Taro 工程使用 `@open-dy/vibecoding-sdk-taro/ui/*`，存在本地组件库的工程沿用 `@/components/ui/*`；先核对文件和公开导出，禁止在 `src/pages/**` 从 `@tarojs/components` 导入这些名字。跳转视频 / 加桌面 / 拍抖音也走所选组件库的 Button，传 `openType` 即可。落地页主列表不要用 `ScrollView`：抖音 H5 预览会丢掉 `scroll-view` 整棵子树（组件外的内容还在、内部列表空白）；真机可以正常滚动。主列表用 `View`，让页面自然滚动。兴趣卡仍按 `${SKILL_DIR}/references/opencard/components.md` 使用白名单组件（含 Taro `Button`），不包含滚动组件。
- 实现页面前，先通过Skill 中对应端的 SDK 文档索引和具体 UI API 确认可复用组件；续改历史工程时也检查已有 `FRONTEND_SRC/components/ui`，保留其业务改动。不要臆造不存在的导出。
- 通用 UI 优先使用实际已安装的 SDK UI 或已有本地组件库；SDK 化工程不要为历史路径复制一份本地 UI，缺失导出先核对包文档，确需新增组件时才补齐，再在页面引用。落地页 `src/pages/**` 禁止从 `@tarojs/components` 导入 `Button` / `Input`。
- 实现页面前，先检查目标项目已安装的 SDK UI、`FRONTEND_SRC/components/ui` 或等价组件库；存在则优先复用，不要在页面里临时造通用按钮、卡片、输入框、弹窗、Tabs、Toast、Empty。落地页页面不要从 `@tarojs/components` 导入 `Button` / `Input`。

## 新建工程命令

普通小程序：

```bash
bash "${SKILL_DIR}/init.sh" /workspace/project/microapp --renderer webview
```

兴趣卡落地页使用同一 renderer。将 `$service_domain` 代入原流程确定的服务域（open 或 closed）：

```bash
bash "${SKILL_DIR}/init.sh" /workspace/project/card-app --renderer webview --with opencard --opencard-service-domain "$service_domain"
```
